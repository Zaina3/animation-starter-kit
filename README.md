<div align="center">

# ✨ Animation Starter Kit

**The free GitHub repos behind the websites that make you go "how did they build that?"**

Smooth scroll · scroll animations · 3D backgrounds · copy-paste components

**Now with copy-paste prompts so Claude can build each one into your site for you.**

[Lenis](#1-lenis) · [GSAP](#2-gsap) · [Vanta.js](#3-vantajs) · [React Bits](#4-react-bits) · [Redesign with Claude](#redesign-your-site-with-claude) · [Bonus](#bonus-picks) · [Credits](#credits)

</div>

> None of this is our code. Every tool here was built and is maintained by the people credited below. If one of them saves you a week of work, go star their repo.

---

## 1. Lenis

**Smooth scroll.** That heavy, buttery scrolling every award-winning site has.

<a href="https://lenis.dev"><img src="assets/lenis.gif" alt="Lenis smooth scroll demo" width="100%"></a>

<img src="https://github.com/darkroomengineering.png?size=40" width="20" align="top"> Built by **[darkroom.engineering](https://github.com/darkroomengineering)**

[![Repo](https://img.shields.io/badge/GitHub-darkroomengineering%2Flenis-181717?logo=github)](https://github.com/darkroomengineering/lenis)
[![Stars](https://img.shields.io/github/stars/darkroomengineering/lenis?style=flat&color=ff98a2)](https://github.com/darkroomengineering/lenis/stargazers)
[![Demo](https://img.shields.io/badge/Live%20demo-lenis.dev-ff98a2)](https://lenis.dev)
![License](https://img.shields.io/badge/License-MIT-green)

```bash
npm i lenis
```
```js
import Lenis from 'lenis'
new Lenis({ autoRaf: true })
```

**Prompt for Claude: add Lenis smooth scroll**

```text
Add Lenis smooth scroll to my site (https://github.com/darkroomengineering/lenis, demo: https://lenis.dev).

My stack: [e.g. Next.js / plain HTML / Vue]

1. Read my code first and tell me where scrolling is set up today and anything that could conflict (other scroll libraries, scroll-snap, fixed or sticky elements, modals).
2. Install lenis and set it up once for the whole site, in the right place for my framework.
3. Tune it so it feels heavy and smooth like lenis.dev, without feeling slow. Tell me which values you chose and why.
4. Make anchor links and "back to top" scroll with Lenis, and stop the page scrolling while a modal or menu is open.
5. Turn it off for people with prefers-reduced-motion, and keep native scrolling on touch devices unless I ask otherwise.
6. If I already use GSAP ScrollTrigger, wire the two together so scroll animations stay in sync.

Show me the changes and how to test them.
```

---

## 2. GSAP

**The animation engine.** Scroll-triggered animations, text reveals, SVG morphing. Every plugin that used to be paid is now free.

<a href="https://gsap.com"><img src="assets/gsap.gif" alt="GSAP site demo" width="100%"></a>

<img src="https://github.com/greensock.png?size=40" width="20" align="top"> Built by **[GreenSock](https://github.com/greensock)**, now part of Webflow

[![Repo](https://img.shields.io/badge/GitHub-greensock%2FGSAP-181717?logo=github)](https://github.com/greensock/GSAP)
[![Stars](https://img.shields.io/github/stars/greensock/GSAP?style=flat&color=0ae448)](https://github.com/greensock/GSAP/stargazers)
[![Demo](https://img.shields.io/badge/Live%20demo-gsap.com-0ae448)](https://gsap.com)
[![License](https://img.shields.io/badge/License-Free%2C%20incl.%20commercial-green)](https://gsap.com/community/standard-license/)

```bash
npm i gsap
```
```js
import gsap from 'gsap'
gsap.to('.box', { x: 200, rotation: 360, duration: 1 })
```

**Prompt for Claude: add GSAP scroll animations**

```text
Add GSAP animations to my site (https://github.com/greensock/GSAP, demo: https://gsap.com). Every plugin is free, including ScrollTrigger and SplitText.

My stack: [e.g. Next.js / plain HTML / Vue]
The feeling I want: [e.g. calm and premium / bold and energetic]

1. Read my page and suggest one animation idea per section. Wait for my OK before building.
2. Hero: a headline reveal with SplitText (lines or words rising in), then the subtext and button.
3. Sections: quiet, consistent scroll reveals with ScrollTrigger. Use the same easing and timing everywhere so it feels like one system.
4. One standout moment only, for example a pinned section or a horizontal scroll, where it suits the content.
5. Animate transform and opacity only. Clean up every animation and ScrollTrigger when a component unmounts (in React, use the useGSAP hook).
6. Respect prefers-reduced-motion with gsap.matchMedia(), and make sure all text is visible if JavaScript fails.

Tell me which plugin powers each effect when you finish.
```

---

## 3. Vanta.js

**Animated 3D backgrounds.** Birds, waves, net, globe, halo. They react to the mouse, and it's one script tag.

<a href="https://www.vantajs.com"><img src="assets/vanta.gif" alt="Vanta.js background effects" width="100%"></a>

<img src="https://github.com/tengbao.png?size=40" width="20" align="top"> Built by **[Teng Bao](https://github.com/tengbao)**

[![Repo](https://img.shields.io/badge/GitHub-tengbao%2Fvanta-181717?logo=github)](https://github.com/tengbao/vanta)
[![Stars](https://img.shields.io/github/stars/tengbao/vanta?style=flat&color=3f8cff)](https://github.com/tengbao/vanta/stargazers)
[![Demo](https://img.shields.io/badge/Live%20demo-vantajs.com-3f8cff)](https://www.vantajs.com)
![License](https://img.shields.io/badge/License-MIT-green)

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.waves.min.js"></script>
<script>VANTA.WAVES({ el: '#hero' })</script>
```

**Prompt for Claude: add a Vanta 3D background**

```text
Add an animated 3D background to my hero section with Vanta.js (https://github.com/tengbao/vanta, demo: https://www.vantajs.com).

My stack: [e.g. Next.js / plain HTML / Vue]
My brand colours: [e.g. #0B1020 background, #FF98A2 accent]
The mood I want: [e.g. calm waves / techy net / soft halo]

1. Suggest the two Vanta effects that best fit my site and colours, and say why. Wait for me to pick.
2. Add the effect behind the hero only, with three.js loaded lazily so it does not slow the first paint.
3. Match the colours to my brand and keep the headline easy to read on top of it. Add a subtle overlay if needed.
4. Destroy the effect when the component unmounts, and pause it when the hero is scrolled off screen.
5. On phones and for people with prefers-reduced-motion, show a static gradient in the same colours instead.

Show me the settings you used so I can tweak them.
```

---

## 4. React Bits

**Copy-paste animated components.** Hundreds of text effects, backgrounds and interactions for React. Grab one, paste it in, done.

<a href="https://reactbits.dev"><img src="assets/react-bits.gif" alt="React Bits site demo" width="100%"></a>

<img src="https://github.com/DavidHDev.png?size=40" width="20" align="top"> Built by **[David Haz](https://github.com/DavidHDev)**

[![Repo](https://img.shields.io/badge/GitHub-DavidHDev%2Freact--bits-181717?logo=github)](https://github.com/DavidHDev/react-bits)
[![Stars](https://img.shields.io/github/stars/DavidHDev/react-bits?style=flat&color=a78bfa)](https://github.com/DavidHDev/react-bits/stargazers)
[![Demo](https://img.shields.io/badge/Live%20demo-reactbits.dev-a78bfa)](https://reactbits.dev)
[![License](https://img.shields.io/badge/License-MIT%20%2B%20Commons%20Clause-green)](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md)

```bash
npx shadcn@latest add @react-bits/SplitText-TS-TW
```

Free to use in your own sites and products; the licence just says don't resell the components themselves.

**Prompt for Claude: add React Bits components**

```text
Upgrade my React site with components from React Bits (https://github.com/DavidHDev/react-bits, demo: https://reactbits.dev).

My stack: [e.g. Next.js + Tailwind + TypeScript]
The feeling I want: [e.g. playful / minimal and premium]

1. Read my pages and suggest up to five React Bits components that would lift them: one text animation for the hero, one background, and a few small interactions. Say where each goes and why. Wait for my OK.
2. Add the ones I pick in the variant that matches my stack (JS or TS, CSS or Tailwind), using their CLI or by copying from the site.
3. Restyle each one to my colours, fonts and spacing so it looks like part of my site, not a demo.
4. Keep it restrained: no more than one animated background and one animated headline per page.
5. Check each component still works on mobile and respects prefers-reduced-motion.

If my site is not React, tell me, and rebuild the same effects with GSAP instead.
```

---

## Redesign your site with Claude

Want all four at once? Paste this one prompt into Claude and it will redesign your whole site with the kit as its toolbox. [Claude Code](https://claude.com/claude-code) inside your project folder works best; on claude.ai, attach or paste your code. Fill in the three lines under MY SITE first.

````text
I want you to redesign my website so it feels like a premium, high-end site, using the Animation Starter Kit as your toolbox and inspiration.

MY SITE
- What it is and who it's for: [e.g. portfolio for a freelance designer]
- Stack: [e.g. Next.js + Tailwind / plain HTML + CSS / Vue]
- The feeling I want: [e.g. calm and expensive / bold and playful / dark and technical]

THE TOOLBOX (all free, from https://github.com/Zaina3/animation-starter-kit)
1. Lenis, smooth scroll. https://github.com/darkroomengineering/lenis (demo: https://lenis.dev)
   npm i lenis  ->  import Lenis from 'lenis'; new Lenis({ autoRaf: true })
2. GSAP, the animation engine, with ScrollTrigger and SplitText (every plugin is free). https://github.com/greensock/GSAP (demo: https://gsap.com)
   npm i gsap  ->  import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; gsap.registerPlugin(ScrollTrigger)
3. Vanta.js, animated 3D backgrounds (waves, birds, net, globe, halo). https://github.com/tengbao/vanta (demo: https://www.vantajs.com)
   Needs three.js. VANTA.WAVES({ el: '#hero' }), and call .destroy() when the element unmounts.
4. React Bits, copy-paste animated React components. https://github.com/DavidHDev/react-bits (demo: https://reactbits.dev)
   React only. Add components with their CLI or copy them from the site.
Bonus, if they fit better: Motion (https://motion.dev), Anime.js (https://animejs.com), Magic UI (https://magicui.design).

HOW I WANT YOU TO WORK
1. Look first. Read my existing code and tell me in a few lines what the site is, what already works, and the three things that make it feel cheap or flat today.
2. Propose before building. Give me a short redesign plan, section by section: what changes in layout, type and spacing, and which ONE animation idea each section gets and from which library. Wait for my OK.
3. Design before motion. Fix hierarchy, spacing, typography and colour first. Animation goes on top of a layout that already looks good when nothing moves.
4. Then build it in my stack, in small steps I can review, and show me how to run it.

RULES FOR THE MOTION
- Less is more. One hero moment per page (for example a Vanta background OR a big GSAP text reveal, not both), then quiet, consistent scroll reveals for the rest.
- Use the right tool: Lenis for scroll feel, GSAP ScrollTrigger for anything tied to scroll position, SplitText for headline reveals, Vanta only behind the hero, React Bits only if my stack is React.
- If my stack is not React, skip React Bits and rebuild the same effect with GSAP instead.
- Keep it fast: animate transform and opacity only, lazy-load Vanta and three.js, pause WebGL when the hero is off screen, and keep the page usable on a mid-range phone.
- Respect prefers-reduced-motion: no smooth scroll, no parallax and no background animation for people who ask for less motion. The content must still be fully readable.
- Never hide content behind an animation that might not run. Text must be visible if JavaScript fails.
- Do not copy the demo sites' designs, text or branding. Use them to understand what the libraries can do, then design something that fits my site.

WHEN YOU FINISH
- List what you changed and which library powers each effect.
- Add a short credits note (in the footer or the README) naming the libraries used and linking their repos.
- Tell me anything you could not check yourself, such as how it feels on a real phone.

Start with step 1.
````

Claude looks at your site first, proposes a section-by-section plan, then builds it. The same prompt is in [PROMPT.md](PROMPT.md) with a few tips.

---

## Bonus picks

<table>
<tr>
<td width="33%" valign="top">
<a href="https://motion.dev"><img src="assets/motion.jpg" alt="Motion"></a>
<h3>Motion</h3>
Animation library for React and vanilla JS (formerly Framer Motion).<br><br>
<img src="https://github.com/mattgperry.png?size=40" width="16" align="top"> by <a href="https://github.com/mattgperry">Matt Perry</a><br>
<a href="https://github.com/motiondivision/motion">Repo</a> · <a href="https://motion.dev">Demo</a> · MIT
</td>
<td width="33%" valign="top">
<a href="https://animejs.com"><img src="assets/anime.jpg" alt="Anime.js"></a>
<h3>Anime.js</h3>
Lightweight JavaScript animation engine.<br><br>
<img src="https://github.com/juliangarnier.png?size=40" width="16" align="top"> by <a href="https://github.com/juliangarnier">Julian Garnier</a><br>
<a href="https://github.com/juliangarnier/anime">Repo</a> · <a href="https://animejs.com">Demo</a> · MIT
</td>
<td width="33%" valign="top">
<a href="https://magicui.design"><img src="assets/magicui.jpg" alt="Magic UI"></a>
<h3>Magic UI</h3>
150+ copy-paste animated components and effects.<br><br>
<img src="https://github.com/magicuidesign.png?size=40" width="16" align="top"> by <a href="https://github.com/magicuidesign">Magic UI</a><br>
<a href="https://github.com/magicuidesign/magicui">Repo</a> · <a href="https://magicui.design">Demo</a> · MIT
</td>
</tr>
</table>

---

## Credits

All credit goes to the people who built these and gave them away for free.

| Tool | Creator | Repo |
|------|---------|------|
| Lenis | [darkroom.engineering](https://github.com/darkroomengineering) | [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) |
| GSAP | [GreenSock](https://github.com/greensock) | [greensock/GSAP](https://github.com/greensock/GSAP) |
| Vanta.js | [Teng Bao](https://github.com/tengbao) | [tengbao/vanta](https://github.com/tengbao/vanta) |
| React Bits | [David Haz](https://github.com/DavidHDev) | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) |
| Motion | [Matt Perry](https://github.com/mattgperry) | [motiondivision/motion](https://github.com/motiondivision/motion) |
| Anime.js | [Julian Garnier](https://github.com/juliangarnier) | [juliangarnier/anime](https://github.com/juliangarnier/anime) |
| Magic UI | [Magic UI](https://github.com/magicuidesign) | [magicuidesign/magicui](https://github.com/magicuidesign/magicui) |

Previews are recordings of each project's own public site. This list isn't affiliated with or endorsed by any of them.
