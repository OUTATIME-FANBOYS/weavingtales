# Weaving Tales

Site for storyteller Anjali Tiwari, at weavingtales.space. Built with Vite and TypeScript.

## Run it

```sh
npm install
npm run dev
```

## Branches

- `develop`: day-to-day work.
- `main`: what is live. Update it with a pull request from `develop` once the build check passes.

GitHub branch rules are not available for this private repository on the free plan.
After cloning, turn on the local hook that blocks force-pushes and deletion of `main` and `develop`:

```sh
git config core.hooksPath .githooks
```

## Before launch

- Confirm the text listed in `PLACEHOLDERS.md` and add photos.
- Set `VITE_FORM_ENDPOINT` (see `.env.example`) to open the enquiry form.
