# SoulCloude Website Integration Map (100% Reuse of 3 Projects)

This document defines how we will reuse and rebrand the three open‑source projects to build a single SoulCloude website with zero waste.

Projects to integrate
- game-website (React + Tailwind + GSAP) → main marketing site style and sections
- v43-tier3-team-29 (React Three Fiber + Theatre.js) → “Meet our Devs / Team & Tech” 3D tour
- Scroll-It (GSAP ScrollTrigger + Canvas frames) → scroll-based journey narrative

High-level approach
- Use game-website as the base for the entire marketing website (Home, About, Features, How it Works, Contact, Footer) and its animation style.
- Create dedicated routes for the 3D Team Tour and the Scroll Journey; also embed the Scroll-It narrative on Home as a section.
- Rebrand all content and assets to SoulCloude while preserving the original styles/animations.

Routes and composition
- / (Home) — from game-website
  - Keep: Navbar, Hero, About, Features (Bento grid), Story, Contact, Footer
  - Rebrand copy and assets to SoulCloude
  - Add a Demos area with buttons to “3D Team Tour” and “Scroll Journey”
  - Embed a condensed Scroll-It section inside Home (pinned canvas)
- /features — from game-website (Features section expanded)
- /how-it-works — from game-website (Story section expanded)
- /about — from game-website (About content + link to team tour)
- /team (or /about/team) — from v43-tier3-team-29
  - Full 3D tour with overlays remapped to: Mission, Team, Stack, Showcase, Credits
- /demos/scroll-journey — from Scroll-It
  - Full canvas-based frame sequence as a standalone demo
- /demos/3d-world — alias to /team for discoverability
- /contact — from game-website (Contact section as page)
- /legal/{privacy,terms} — simple pages linked in footer

100% usage mapping (no waste)
1) game-website
- Use all key sections and components as-is:
  - Navbar (scroll-hide), Hero (GSAP video), About, Features (Bento grid), Story, Contact, Footer
  - Utilities: constants, utils, buttons, animation hooks
- Replace assets and constants (logo, videos, links) with SoulCloude versions
- Preserve all feature tiles (feature1..5) by mapping to app features (Hackathons, Teams, Startups, AI Onboarding, Messaging/Notifications)

2) v43-tier3-team-29 (3D Team & Tech tour)
- Use Canvas/Experience, Overlay Navbar, SectionDetails, TeamCarousel, SoundControl, Effects, Theatre camera sequence, particles/sparks if available
- Replace overlay copy with:
  - about → Our mission
  - team → Meet the devs (teamData)
  - stack → Tech stack (React, Flutter, Firebase, R3F, GSAP, Theatre.js)
  - portfolio → Showcase (app demos/screens)
  - credits → Attributions for open-source assets
- Keep audio & cursor interactions; add an entry button “Enter 3D Tour” and lazy-load the bundle

3) Scroll-It (scroll journey)
- Use the full frame sequence with GSAP ScrollTrigger (179 frames)
- Embed a condensed pinned section on Home and a full demo page under /demos/scroll-journey
- Maintain the headline concept, adapt copy to SoulCloude journey (Idea → Team → Build → Submit → Launch)

Asset organization
- Place assets under unified public with namespaces to avoid collisions:
  - /public/gw/** → assets from game-website (img, videos, audio)
  - /public/scroll/** → frames and styles from Scroll-It
  - /public/v43/** → three models/textures/audio from v43-tier3-team-29
- Update paths in components accordingly

Technical architecture
- Single repo app: React + Vite + Tailwind + GSAP
- Demos as lazy-loaded modules:
  - src/demos/gsap-hero (home sections)
  - src/demos/scroll-it (canvas frames + ScrollTrigger)
  - src/demos/three-world (R3F + Theatre.js)
- Performance:
  - React.lazy + Suspense for demos
  - IntersectionObserver to load heavy sections when in-view
  - Reduced motion support: fallback images/videos
- SEO/Analytics:
  - OG/Twitter cards, sitemap, robots
  - Lightweight analytics (Plausible/Umami or Firebase Analytics)

Branding and content tasks
- Replace Zentry/Nova references with SoulCloude across all components
- Update constants: NAV_ITEMS, LINKS, SOCIAL_LINKS, VIDEO_LINKS
- Copywriting:
  - Home Hero (tagline + CTA)
  - About (what SoulCloude is, who it’s for)
  - Features grid (Hackathons, Teams, Startups, AI, Messaging/Notifications)
  - How it Works (Builders / Organizers / Startups)
  - Contact (Partner/Waitlist)
  - Credits (v43 models/assets + any reused media)
- Team data: populate TeamCarousel with SoulCloude team

Licensing and attribution
- Retain attributions required by v43-tier3-team-29 (models/assets) in the Credits section
- Ensure media licenses from game-website are respected; replace assets if needed

Implementation steps (phased)
- M1: Rebrand game-website into unified site
  - Copy components → src/sections and components
  - Tailwind + utilities wired
  - Replace logo, links, copy placeholders
- M2: Integrate Scroll-It
  - Create /demos/scroll-journey route
  - Add condensed section to Home
  - Optimize frame loading
- M3: Integrate v43-tier3-team-29 (3D tour)
  - Create /team with lazy-loaded R3F + Theatre
  - Map overlays to SoulCloude content
- M4: Content polish
  - Fill copy (Intro + Product Guide docs)
  - SEO/OG + analytics
- M5: QA + Launch
  - Performance checks, accessibility, responsive QA

Acceptance criteria
- Home, Features, How it Works, About, Contact pages using game-website style
- /team 3D tour functional with SoulCloude overlays and team data
- /demos/scroll-journey functional, and a concise Scroll-It section on Home
- Brand-consistent copy and assets; licensing/credits in place
- Lazy-loaded demos, good performance on non-3D pages, analytics + SEO configured

Notes
- We will use 100% of the components/sections from game-website, the full 3D experience + overlays from v43-tier3-team-29, and the full frame sequence from Scroll-It.
- Heavy demos load on demand to keep the main site fast.
