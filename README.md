# Isuru Dilantha, portfolio site

A static site built with [Astro](https://astro.build). Fifteen pages, no database, no tracking and no server to look after. It costs nothing to host on GitHub Pages.

## Run it on your Mac

You need Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:4321. The page updates as you edit.

## Change the words

Almost everything is in one file: `src/data/site.ts`.

| To change | Edit in `src/data/site.ts` |
| --- | --- |
| Email, LinkedIn, GitHub, location | `person` |
| Jobs and results on the home page | `jobs` |
| Skills on the home page | `skills` |
| The timeline on the About page | `path` |
| An app, its screenshots or its demo | `apps` |
| The "My part" text on app pages | `myPart` |
| The CV page | `cv` |

The two project write-ups are in `src/pages/work.astro`. Colours and type sizes are at the top of `public/site.css`.

## Update the CV

The CV page and the PDF should say the same thing, so change them together.

1. Edit `cv` in `src/data/site.ts`.
2. Run `npm run dev` and open http://localhost:4321/cv in Chrome.
3. Press Cmd+P and choose Save as PDF, with headers and footers turned off. The menu and footer are left out for you.
4. Save it over `public/cv/Isuru-Dilantha-CV.pdf`.

To use a CV you made somewhere else, save it over the same file. Check it for your phone number first, because anyone can download it.

## Add an app

1. Put a 585 px wide screenshot in `public/img/` as a `.webp` file.
2. Copy an entry in `apps`, give it a new `slug` and set `page: true`.
3. For a "Try it" button, put a single-file web build in `public/demos/` and set `demo` to its name. Check that the file has no personal data in it.

TripMe has no demo on purpose, because its web build contains real trips. ToolMe has none because the file is about 20 MB.

## Put it online

1. Create a public GitHub repository named `idilantha.github.io`.
2. Push this folder to its `main` branch.
3. In the repository, open Settings, then Pages, and set Source to GitHub Actions.

The workflow in `.github/workflows/deploy.yml` builds and deploys the site on every push. It appears at https://idilantha.github.io.

### Use your own domain

1. Add the domain under Settings, then Pages, and follow the DNS steps there.
2. Change `site` in `astro.config.mjs` to the new address, so search engines and link previews use it.
