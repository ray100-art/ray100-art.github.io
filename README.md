# Brian Ndung'u · Portfolio

Personal site, live at **https://briandungu.github.io/**.

## What's on it

- **Selected work:** five live projects with screenshots: ParkNairobi, TrainSMART, DaktariAssist,
  DRIP and HotelLux Karen. Each has its own page at `/work/<name>/` covering the problem, what was
  built, the decisions behind it, and its known limits.
- **In progress:** ScoutBridge AI, Orchestrator, CryptoBot and SokoniApp, each with what works today
  and what doesn't.
- **All projects:** every repository on my GitHub in one table, with private ones marked.

## How it's built

- [Astro](https://astro.build) with TypeScript in strict mode. The output is plain static HTML and CSS,
  with a few lines of JavaScript for the mobile menu and the contact form.
- All project content lives in one typed file, `src/data/projects.ts`. The home page and the project
  pages are generated from it, so adding a project means adding one object.
- Light and dark themes follow the visitor's system setting.
- The contact form posts to Formspree with `fetch`, reports the real result, and falls back to email.
- Every push to `main` runs `astro check` and the build in GitHub Actions, then deploys to GitHub Pages.

```
src/
  data/projects.ts        every project, typed
  layouts/Base.astro      page shell, meta tags, header and footer
  components/RepoLinks.astro
  pages/index.astro       home page
  pages/work/[slug].astro one page per project
  styles/global.css
public/                   screenshots, favicon, social preview image
```

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check and build to dist/
```

## Contact

[Email](mailto:ndungub058@gmail.com) · [LinkedIn](https://www.linkedin.com/in/brian-ndung-u-7a0a31345/) · [GitHub](https://github.com/briandungu)
