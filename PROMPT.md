# Redesign prompt for Claude

Copy everything in the box below and paste it into Claude (Claude Code inside your project works best; claude.ai works too if you paste or attach your code). Fill in the three lines at the top first.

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

## Tips

- **Give Claude your real code.** In Claude Code, run it from your project folder. On claude.ai, attach the files or paste the main page.
- **Send a screenshot** of the current site and one or two sites whose feel you like. Say what you like about them.
- **Licences:** Lenis, Vanta, Motion, Anime.js and Magic UI are MIT. GSAP is free including commercial use under its own licence. React Bits is free to use in your sites and products; its licence only stops you reselling the components themselves.
