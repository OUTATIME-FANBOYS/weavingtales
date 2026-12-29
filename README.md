# Weaving Tales

Site for storyteller Anjali Tiwari, at weavingtales.space. Built with Astro as a static page, with Keystatic for editing.

## Run it

```sh
npm install
npm run dev
```

## Edit the words

Run `npm run dev`, then open http://127.0.0.1:4321/keystatic. Saving writes the files in `content/`; commit them as usual.

The deployed site has no editor yet. To add it, set `PUBLIC_KEYSTATIC_STORAGE=github` and follow
[Keystatic's GitHub mode](https://keystatic.com/docs/github-mode) to create its GitHub App and keys.
Editors need write access to this repository, and `main` only accepts pull requests.

## Code layout

- `content/`: the words on the page, saved by the editor.
- `keystatic.config.ts`: the fields the editor shows.
- `src/pages/index.astro`: the one page.
- `src/components/`: `atoms`, `molecules`, `organisms` and `templates`, each with its CSS alongside.
- `*.client.ts`: the parts that run in the browser.
- `src/art/`: the stitched drawings.
- `src/site.ts`: fixed labels and links.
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
