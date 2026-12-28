# Himanshu Srivastava: portfolio

Single-page portfolio built with React, TypeScript and Vite. No UI or animation libraries: the parallax is one small hook, and the silhouettes are SVG drawn in code.

## Run it

Needs Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev
```

`npm run build` type-checks and writes the site to `dist/`.

## Edit it

- `src/content.ts`: all resume content. Fill in `github`, `aiProject.repo` or `aiProject.demo` and the matching buttons appear.
- `public/Himanshu-Srivastava-Resume.pdf`: the resume behind the download buttons. Replace the file to update it.
- `src/assets/logos/`: company logos, matched to jobs, projects and certifications in `src/content.ts`.
- `src/styles.css`: colours for the dark and light themes are defined at the top.
- `src/useParallax.ts`: parallax for any element with `data-depth`.
- `public/og.png`: the image shown when the link is shared.

Parallax and looping animation turn off for visitors who prefer reduced motion.

## Deploy to Netlify

Import the GitHub repository in Netlify. `netlify.toml` already sets the build command, publish folder and Node version.
