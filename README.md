<div align="center">

# ✨ Animation Starter Kit

**The free GitHub repos behind the websites that make you go "how did they build that?"**

Smooth scroll · scroll animations · 3D backgrounds · copy-paste components

[Lenis](#1-lenis) · [GSAP](#2-gsap) · [Vanta.js](#3-vantajs) · [React Bits](#4-react-bits) · [Bonus](#bonus-picks) · [Redesign with Claude](#redesign-your-site-with-claude) · [Credits](#credits)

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

## Redesign your site with Claude

Don't want to wire these up by hand? Give Claude the whole kit as its toolbox and let it redesign your site with you.

1. Open **[PROMPT.md](PROMPT.md)** and copy the prompt.
2. Fill in the three lines at the top: what your site is, your stack, and the feeling you want.
3. Paste it into Claude. [Claude Code](https://claude.com/claude-code) inside your project folder works best; on claude.ai, attach or paste your code.

Claude will look at your site first, propose a section-by-section plan, then build it using Lenis, GSAP, Vanta and React Bits where each one fits. The prompt tells it to fix the design before adding motion, keep the page fast, respect reduced-motion settings, and credit the libraries it uses.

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
