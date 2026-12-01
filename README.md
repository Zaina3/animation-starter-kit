# Free GitHub repos for insane website animations

The repos from the video, with links to the code and the live demos. All free to use.

| # | Repo | What it does | Live demo | Stars | License |
|---|------|--------------|-----------|-------|---------|
| 1 | [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | Smooth scroll. The buttery scrolling you see on award-winning sites. | [lenis.dev](https://lenis.dev) | 17k+ | MIT |
| 2 | [greensock/GSAP](https://github.com/greensock/GSAP) | The animation library behind most scroll and text animations. Every plugin (ScrollTrigger, SplitText, MorphSVG) is now free. | [gsap.com](https://gsap.com) | 31k+ | Free, incl. commercial use ([terms](https://gsap.com/community/standard-license/)) |
| 3 | [tengbao/vanta](https://github.com/tengbao/vanta) | Animated 3D backgrounds (waves, birds, net, globe, halo) in a few lines of code. | [vantajs.com](https://www.vantajs.com) | 7k+ | MIT |
| 4 | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | Hundreds of copy-paste animated React components and backgrounds. | [reactbits.dev](https://reactbits.dev) | 53k+ | MIT + Commons Clause (use in your sites, don't resell the components) |

## Quick start

**Lenis**
```bash
npm i lenis
```
```js
import Lenis from 'lenis'
new Lenis({ autoRaf: true })
```

**GSAP**
```bash
npm i gsap
```
```js
import gsap from 'gsap'
gsap.to('.box', { x: 200, rotation: 360, duration: 1 })
```

**Vanta.js**
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.waves.min.js"></script>
<script>VANTA.WAVES({ el: '#hero' })</script>
```

**React Bits**
```bash
npx shadcn@latest add @react-bits/SplitText-TS-TW
```
Or copy any component straight from [reactbits.dev](https://reactbits.dev).

## Bonus (not in the video)

| Repo | What it does | Live demo |
|------|--------------|-----------|
| [motiondivision/motion](https://github.com/motiondivision/motion) | Animation library for React and vanilla JS (formerly Framer Motion). MIT. | [motion.dev](https://motion.dev) |
| [juliangarnier/anime](https://github.com/juliangarnier/anime) | Lightweight JavaScript animation engine. MIT. | [animejs.com](https://animejs.com) |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | Copy-paste animated components and effects. MIT. | [magicui.design](https://magicui.design) |

---
Star counts as of December 2026.
