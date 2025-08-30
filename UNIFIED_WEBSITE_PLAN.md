# SoulCloude Unified Website Plan

## Goals and Positioning

### Primary Goals
- Explain what SoulCloude is (problem, solution, value) and who it’s for.
- Showcase app features: hackathons, team formation, startups marketplace, messaging, notifications, AI onboarding.
- Drive conversions: app downloads, join waitlist, partner contact (organizers/investors/mentors).
- Provide interactive demos to make the site memorable (GSAP + Three.js experiences).

### Secondary Goals
- SEO and shareable previews (Open Graph/Twitter cards).
- Simple content pipeline for updates (edit JSON/Markdown, not code).
- Lightweight analytics and A/B-ready CTAs.

## Target Audiences
- Builders/students/professionals who want to join hackathons, teams, or roles.
- Organizers (universities/communities) who want team formation + submissions + judging.
- Founders/startups looking to recruit.
- Mentors/judges/investors.

## Information Architecture (Site Map)
- Home (Landing)
  - Hero (GSAP-driven, cinematic message + CTA)
  - What is SoulCloude (value prop)
  - App Features Overview (cards)
  - Interactive Demos Entry Points (scroll animation, 3D world, etc.)
  - Social proof (logos/testimonials)
  - Primary CTA (Download app / Join waitlist)
- Features
  - Hackathons (events, registration, team formation, submissions, judging)
  - Teams (roles/skills, invites, join requests)
  - Startups (roles marketplace, matches)
  - Messaging + Notifications
  - AI onboarding (conversational profile + summary)
  - Screenshots or mini video loops
- How it works
  - For Builders (onboarding → join/create team → submit → ongoing opportunities)
  - For Organizers (create event → manage teams → submissions → judging)
  - For Startups (post roles → apply/match → onboard)
  - Short step-by-step visuals
- Demos (Interactive)
  - Demo 1: GSAP Hero Experience (from game-website) adapted to SoulCloude branding
  - Demo 2: Scroll-It canvas animation (scroll-driven narrative about “start small → team up → launch”)
  - Demo 3: 3D interactive world (v43-tier3-team-29) adapted as a “SoulCloude world” tour with stops: About → Team → Stack → Portfolio → Credits
- About
  - Mission, story, team highlights
  - Link to Product Guide and Non-Technical Intro
- Success stories
  - Real or placeholder (launch later)
- FAQ
- Contact/Partner
  - For organizers/mentors/investors: form and email
- Legal
  - Privacy, Terms

## Content Strategy and Copy Outline
- Tone: friendly, builder-centric, clear, inviting.
- Source content:
  - `soulcloude_app/docs/SoulCloude_Intro_NonTechnical.md` → Home copy, About section, “Who it’s for”.
  - `soulcloude_app/docs/SoulCloude_Product_Guide.md` → Features, How it works, User flows.
- CTAs by persona:
  - Builders: “Get the app”, “Join a hackathon”, “Find a team”.
  - Organizers: “Run a hackathon with us”.
  - Startups: “Post a role” (waitlist if not ready).
- Demo narratives:
  - GSAP Hero: “Build together” cinematic intro + CTA.
  - Scroll-It: Scroll from idea → team formation → build → submit → grow.
  - 3D World: Teleport through sections (About, Team, Stack, Portfolio/Showcase, Credits).

## Visual and Interaction Design
- Brand
  - Replace any external project references (Zentry/Nova) with SoulCloude.
  - Modern, minimal, vibrant color accents. Optional dark/light mode (phase 2).
- Components
  - Responsive grid, cards, Bento grid for features (inspired by game-website).
  - Animated titles and subtle transitions (GSAP).
  - Lazy-loaded interactive sections (R3F/Three and canvas).
- Accessibility
  - Semantic headings, focus states, reduced motion preference, alt text, color contrast.

## Technical Architecture
- Stack
  - React + Vite
  - Tailwind CSS
  - GSAP for animations
  - React Three Fiber + Drei for the 3D demo
- Structure
  - Single project at `soulcloude-website/unified-site`.
  - Client routes: `/`, `/features`, `/how-it-works`, `/demos`, `/about`, `/faq`, `/contact`.
  - Content via JSON/MD under `src/content` (e.g., `features.json`, `faqs.json`).
- Performance and Loading
  - Code-split demos using `React.lazy` and `Suspense`.
  - Use `IntersectionObserver` to load demos only when visible.
  - Preload critical fonts and hero assets.
- Assets
  - Reuse videos/images/audio from `game-website`.
  - Reuse frames from `Scroll-It` (already optimized to webp frames).
  - Reuse selected 3D models from `v43-tier3-team-29` (strip unused assets).
- Integration with app/backend (optional v2)
  - MVP static content.
  - Phase 2: fetch featured hackathons/startups via Firebase.
- Analytics and SEO
  - Meta tags, OG/Twitter cards per page.
  - Simple analytics (Plausible, Umami, or Firebase Analytics Web).
  - `sitemap.xml` and `robots.txt`.

## Open-source Demos Integration Plan
- `game-website` (React + Tailwind + GSAP)
  - Use Hero, Navbar, Features, Contact, Footer as a base.
  - Replace content and assets with SoulCloude branding.
  - Keep GSAP-driven hero with videos (brand-aligned).
- `Scroll-It` (GSAP ScrollTrigger + Canvas frames)
  - Embed in Demos page as “Scroll story”.
  - Initialize only when in viewport; isolate in a component.
  - Maintain frame path; ensure frames are shipped in `/public`.
- `v43-tier3-team-29` (React Three Fiber + Theatre.js)
  - Use as an optional “3D Tour”.
  - Replace overlays/copy with SoulCloude sections.
  - Lazy load and gate with “Enter 3D Tour” button.

## Navigation and Routing
- Header: Logo, Home, Features, How it works, Demos, About, Contact, CTA button.
- Footer: Links to Legal, Docs (Product Guide/Intro), Social.
- Sticky Nav with hide-on-scroll behavior (from game-website).

## Conversion and Forms
- Primary CTA: Get the app (App Store/Play Store or `/app-download` page with platform buttons).
- Secondary CTA: Join waitlist (Firestore or Formspree endpoint).
- Partner contact form with category dropdown; route by audience type.

## Project Structure (Proposed)
```
src/
  app.tsx, main.tsx, index.css
  components/ (Navbar, Footer, Hero, FeatureCard, CTA, etc.)
  sections/ (HomeHero, FeaturesGrid, HowItWorks, DemosIntro, etc.)
  demos/
    gsap-hero/
    scroll-it/
    three-world/
  content/ (features.json, faqs.json, how-it-works.json or .md)
  lib/ (utils/helpers, analytics, constants)
public/
  img/, videos/, audio/, 3d/
```

## Branding and Content Tasks
- Replace text and links in demo components.
- Create composable `FeatureCard` mapping to `content/features.json`.
- Write initial copy from the two docs (Intro + Product Guide).
- Ensure licensing compliance and update attributions.

## Licensing and Attribution
- Keep attributions from `v43-tier3-team-29` (models/assets).
- Replace or properly attribute `game-website` media if required.

## Performance, Quality, and Testing
- Targets
  - Lighthouse: Performance > 90 (desktop), > 80 (mobile) for non-3D pages.
  - Bundle size kept in check; demos lazy-loaded.
- Testing
  - Basic route smoke tests.
  - Render tests for critical sections.
  - Visual checks across breakpoints.
- CI
  - Build on push; optional deploy previews (Netlify/Vercel) or Firebase Hosting previews.

## Deployment
- Firebase Hosting (aligns with existing infra), or Netlify/Vercel.
- Preview channels for PRs.
- Domain mapping (`soulcloude.app` or `www` subdomain).

## Phased Delivery Plan
1) Phase 0: Alignment — Approve IA, design direction, demo integration scope.
2) Phase 1: Scaffold + Base — Vite + Tailwind + React; Nav/Footer; content pipeline; SEO/analytics.
3) Phase 2: Content + Visuals — Home, Features, How it works, About, FAQ.
4) Phase 3: Demos — Integrate GSAP hero, Scroll-It, 3D world (lazy-loaded) and brand alignment.
5) Phase 4: Conversion — App download page, waitlist form, partner contact form.
6) Phase 5: Polish — Accessibility, responsiveness QA, performance pass.
7) Phase 6: Launch — Deploy, monitor, iterate.

## Acceptance Criteria (MVP)
- Live site with Home, Features, How it works, Demos, About, FAQ, Contact.
- At least two interactive demos working responsively and lazy-loaded.
- Clear CTAs and working forms (dummy or real endpoint).
- SEO meta and analytics configured.
- Brand-consistent visuals and copy aligned to docs.

## Open Questions
- Do you want dynamic content (featured hackathons/startups) pulled from Firebase in v1, or keep it static first?
- What are the target app store links, or should we use a waitlist CTA first?
- Preferences on analytics (Plausible vs Firebase Analytics vs none)?
- Any brand guidelines (logo, colors, fonts) to apply?

## Next Steps
- Pick an option:
  1) Approve this plan and scaffold the unified site and base pages.
  2) Adjust the plan (tell me the changes).
  3) Provide brand assets (logo/colors/fonts) and app store links so we can integrate them while scaffolding.
