# Rakesh Gandarapu — Portfolio (React + Vite)

A full stack developer portfolio built with React. The design's signature element is a
client → server → data pipeline diagram that mirrors how a real request flows through the
stack — the same color system (teal/amber/violet) then tags every skill and project badge
by which layer it belongs to.

## Project structure

```
rakesh-portfolio/
├── index.html              Vite HTML entry, loads fonts + mounts React
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx             React root
    ├── App.jsx              Composes all sections
    ├── index.css            All design tokens + styles (global stylesheet)
    ├── data/
    │   └── portfolioData.js Every piece of content — edit this to update the site
    ├── hooks/
    │   └── useInView.js     Scroll-reveal IntersectionObserver hook
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Pipeline.jsx     The animated client→server→data diagram
        ├── About.jsx
        ├── Projects.jsx
        ├── Skills.jsx
        ├── Education.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── Reveal.jsx       Reusable fade/slide-up wrapper for sections
```

## Run it locally

You'll need [Node.js](https://nodejs.org) installed (v18+).

```bash
npm install
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
```

This outputs a static `dist/` folder you can deploy to Vercel, Netlify, GitHub Pages, or any
static host.

## Editing content

Almost everything on the page — your name, projects, skills, education, contact links — lives
in `src/data/portfolioData.js`. Update that file and the whole site updates; you shouldn't need
to touch the component files for routine content changes.

## Editing the look

Colors, fonts, spacing, and animation timing are defined as CSS variables and rules in
`src/index.css`. The three accent colors (`--client`, `--server`, `--data`) drive the
color-coding used throughout the badges and section borders.
