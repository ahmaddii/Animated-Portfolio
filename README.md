# Malik Ahmad Rasheed — Portfolio

A dark, developer-themed portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. Features a scroll-spy sidebar nav, animated skills marquee, cursor-following gradient glow, and case-study detail pages for projects.

**Live site:** 

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — dev server & build tooling
- **Tailwind CSS** — styling
- **lucide-react** — icons

---

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
  components/
    sections/            One component per page section (Intro, About, Projects, ...)
    project-detail/      Case-study detail page + fake app-UI "screenshot" mocks
    Sidebar.tsx           Desktop left nav
    MobileNav.tsx          Mobile top bar + dropdown nav
    Marquee.tsx             Animated scrolling skills strip
    CursorGlow.tsx           Gradient blob that follows the cursor
    Reveal.tsx                Scroll-in fade/slide-up wrapper
    ScrollProgress.tsx         Top progress bar
    Eyebrow.tsx                  Small "01 —" numbered label
  data/
    profile.ts             Bio, nav, stats, badges, personal info, expertise list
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

---

## Features

- 🖱️ **Cursor glow** — gradient blob that follows the mouse (disabled on touch devices)
- 📊 **Scroll-spy sidebar** — active section highlights automatically as you scroll
- 📱 **Responsive nav** — sidebar on desktop, top bar + dropdown on mobile
- 🎞️ **Scroll-in animations** — fade/slide-up reveals via `Reveal.tsx`
- 🧵 **Animated skills marquee** — infinite scrolling tech strip
- 📄 **Case study pages** — dedicated detail view per project with CSS-only mockups
- ♿ **Accessibility-aware** — respects `prefers-reduced-motion`

---

## Making It Yours

Almost everything lives in `src/data/*.ts` — you shouldn't need to touch component internals for basic edits.

| What to change                          | Where                                            |
| ---------------------------------------- | ------------------------------------------------- |
| Name, role, location, sidebar text       | `src/components/Sidebar.tsx`, `src/components/MobileNav.tsx` |
| Bio, personal info, education, expertise | `src/data/profile.ts`                            |
| Tech stack, AI/ML skills, contact links  | `src/data/skills.ts`                             |
| Projects + featured project              | `src/data/projects.ts`                           |
| Colors / fonts                           | CSS variables at the top of `src/index.css` (`--bg`, `--accent`, etc.) |

---

## Notes

- The **"Case study"** buttons open a full detail page (`ProjectDetail.tsx`) with fake-but-convincing app-UI mockups generated purely in CSS — swap in real screenshots whenever you have them.
- Icons are from [lucide-react](https://lucide.dev/).
- Cursor glow and scroll animations respect `prefers-reduced-motion` and disable themselves on touch devices where relevant.

---

## License

This project is open for personal use as a portfolio template. If you use it as a base for your own site, a credit/link back is appreciated but not required.
