# Weaving Tales

Site for storyteller Anjali Tiwari, at weavingtales.space. Built with Vite and TypeScript.

## Run it

```sh
npm install
npm run dev
```

## Code layout

The page is static. Components are TypeScript functions that return HTML, rendered into `index.html` at build time.

- `src/content.ts`: all the words on the page.
- `src/components/`: `atoms`, `molecules`, `organisms` and `templates`, each with its CSS alongside.
- `*.client.ts`: the parts that run in the browser.
- `src/art/`: the stitched drawings.
- `src/styles/`: colours, fonts and base rules; `index.css` sets the stylesheet order.

## Branches

- `develop`: day-to-day work.
- `main`: what is live. Update it with a pull request from `develop` once the build check passes.

GitHub rules block force-pushes and deletion of both branches, and `main` accepts changes only through a pull request.
A local hook also stops force-pushes and deletion before they leave your machine:

```sh
git config core.hooksPath .githooks
```

## Before launch

- Confirm the text listed in `PLACEHOLDERS.md` and add photos.
- Set `VITE_FORM_ENDPOINT` (see `.env.example`) to open the enquiry form.
