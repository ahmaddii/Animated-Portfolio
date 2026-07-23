# Portfolio

A dark, developer-themed portfolio built with **React + TypeScript + Vite + Tailwind CSS**.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    sections/           One component per page section (Intro, About, Projects, ...)
    project-detail/      The case-study detail page + fake app-UI "screenshot" mocks
    Sidebar.tsx           Desktop left nav
    MobileNav.tsx          Mobile top bar + dropdown nav
    Marquee.tsx             Animated scrolling skills strip
    CursorGlow.tsx           Gradient blob that follows the cursor
    Reveal.tsx                Scroll-in fade/slide-up wrapper
    ScrollProgress.tsx         Top progress bar
    Eyebrow.tsx                  Small "01 —" numbered label
  data/
    profile.ts             Your bio, nav, stats, badges, personal info, expertise list
    skills.ts                Tech stack, AI/ML skills, contact links
    projects.ts                Project + featured project content
  hooks/
    useActiveSection.ts     Scroll-spy for the sidebar nav
    useScrollProgress.ts      Scroll progress percentage
  types.ts                  Shared TypeScript interfaces
  App.tsx                    Composes everything together
  main.tsx                    React entry point
  index.css                    Design tokens (CSS vars), marquee keyframes, global styles
```

## Making it yours

Almost everything lives in `src/data/*.ts` — you shouldn't need to touch the
components themselves for basic edits:

- **Name, role, location, sidebar text** → `src/components/Sidebar.tsx` and
  `src/components/MobileNav.tsx` (currently hardcoded as "Your Name")
- **Bio, personal info, education, expertise list** → `src/data/profile.ts`
- **Stack + AI/ML skills + contact links** → `src/data/skills.ts`
- **Projects + featured project** → `src/data/projects.ts`
- **Colors / fonts** → CSS variables at the top of `src/index.css`
  (`--bg`, `--accent`, etc.)

## Notes

- The "Case study" buttons open a full detail page (`ProjectDetail.tsx`) with
  fake-but-convincing app-UI mockups generated purely in CSS — swap in real
  screenshots whenever you have them.
- Icons are from [lucide-react](https://lucide.dev/).
- The cursor glow and scroll animations respect `prefers-reduced-motion` and
  disable themselves on touch devices where relevant.
