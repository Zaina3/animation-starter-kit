// Records smooth 1080p clips of each repo page + live site for the video.
// Usage: node recordings/record.mjs [clip-name ...]   (no args = all clips)
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.dirname(new URL(import.meta.url).pathname);
const W = 1920, H = 1080, DSF = 1.5; // 1280x720 CSS px, so UI reads big on a phone
const rec = { paused: false, pausedAt: 0, skipped: 0 };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Slow, even wheel scroll: `px` total over `ms`.
async function scroll(page, px, ms) {
  const steps = Math.round(ms / 16);
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, px / steps);
    await sleep(16);
  }
}
// Glide the cursor along a path of [x, y] points.
async function glide(page, pts, msPerLeg = 900) {
  for (const [x, y] of pts) {
    await page.mouse.move(x, y, { steps: Math.round(msPerLeg / 16) });
  }
}

const github = (repo) => async (page) => {
  await page.goto(`https://github.com/${repo}`, { waitUntil: 'load' });
  await sleep(1200);
  return async () => {
    await sleep(900);
    await scroll(page, 1300, 5500);
    await sleep(600);
  };
};

const CLIPS = {
  '01-lenis-github': github('darkroomengineering/lenis'),
  '01-lenis-site': async (page) => {
    await page.goto('https://lenis.dev', { waitUntil: 'load' });
    await sleep(4000);
    return async () => {
      await sleep(800);
      await scroll(page, 4200, 9000);
      await sleep(800);
    };
  },
  '02-gsap-github': github('greensock/GSAP'),
  '02-gsap-site': async (page) => {
    await page.goto('https://gsap.com', { waitUntil: 'load' });
    await sleep(4000);
    return async () => {
      await sleep(800);
      await scroll(page, 4200, 9000);
      await sleep(800);
    };
  },
  '03-vanta-github': github('tengbao/vanta'),
  '03-vanta-site': async (page) => {
    await page.goto('https://www.vantajs.com/?effect=birds', { waitUntil: 'load' });
    await sleep(3500);
    return async () => {
      for (const fx of ['waves', 'net', 'globe', 'halo']) {
        await glide(page, [[300, 200], [900, 350], [600, 180]], 700);
        rec.pause(); // hard cut between effects, no white flash
        await page.goto(`https://www.vantajs.com/?effect=${fx}`, { waitUntil: 'load' });
        await sleep(1200);
        rec.resume();
      }
      await glide(page, [[300, 200], [900, 350]], 800);
    };
  },
  '04-reactbits-github': github('DavidHDev/react-bits'),
  '04-reactbits-site': async (page) => {
    await page.goto('https://reactbits.dev', { waitUntil: 'load' });
    await sleep(4000);
    return async () => {
      await glide(page, [[400, 260], [870, 400], [640, 300]], 700);
      await scroll(page, 3400, 8000);
      await sleep(800);
    };
  },
};

async function record(browser, name, setup) {
  const dir = path.join(OUT, '.frames', name);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });

  const ctx = await browser.newContext({ viewport: { width: W / DSF, height: H / DSF }, deviceScaleFactor: DSF, colorScheme: 'dark' });
  const page = await ctx.newPage();
  const action = await setup(page);

  // Decline any cookie banner before rolling.
  for (const label of ['Reject all', 'Reject All', 'Decline', 'Deny', 'Only necessary']) {
    const b = page.getByRole('button', { name: label, exact: true });
    if (await b.count().catch(() => 0)) { await b.first().click().catch(() => {}); await sleep(500); break; }
  }

  const cdp = await ctx.newCDPSession(page);
  const frames = [];
  rec.skipped = 0; rec.paused = false;
  rec.pause = () => { rec.paused = true; rec.pausedAt = performance.now(); };
  rec.resume = () => { rec.skipped += (performance.now() - rec.pausedAt) / 1000; rec.paused = false; };
  cdp.on('Page.screencastFrame', (f) => {
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
    if (rec.paused) return;
    const file = path.join(dir, `${String(frames.length).padStart(5, '0')}.jpg`);
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
    frames.push({ file, t: f.metadata.timestamp - rec.skipped });
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 95, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
  await action();
  await cdp.send('Page.stopScreencast');
  await ctx.close();

  // Real per-frame timing -> constant 30fps mp4.
  const list = ['ffconcat version 1.0'];
  frames.forEach((f, i) => {
    const d = i + 1 < frames.length ? Math.min(Math.max(frames[i + 1].t - f.t, 0.001), 2) : 0.3;
    list.push(`file '${f.file}'`, `duration ${d.toFixed(4)}`);
  });
  list.push(`file '${frames.at(-1).file}'`);
  const listFile = path.join(dir, 'list.txt');
  fs.writeFileSync(listFile, list.join('\n'));
  const mp4 = path.join(OUT, `${name}.mp4`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', listFile,
    '-vf', `fps=30,scale=${W}:${H}:flags=lanczos`, '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', mp4]);
  const secs = frames.at(-1).t - frames[0].t;
  console.log(`${name}: ${frames.length} frames, ${secs.toFixed(1)}s -> ${mp4}`);
}

const want = process.argv.slice(2);
const browser = await chromium.launch({
  channel: 'chrome',
  headless: !process.env.HEADED,
  args: ['--enable-gpu', '--use-angle=metal', '--ignore-gpu-blocklist', '--hide-scrollbars'],
});
for (const [name, setup] of Object.entries(CLIPS)) {
  if (want.length && !want.includes(name)) continue;
  try { await record(browser, name, setup); } catch (e) { console.error(`${name} FAILED: ${e.message}`); }
}
await browser.close();
fs.rmSync(path.join(OUT, '.frames'), { recursive: true, force: true });
