# ERAATICS

A static, cinematic website for Dued, an Indian personal robotics concept. The funding proposal and six-month roadmap are public.

## Local development

Use Node 24 and run `npm ci`, followed by `npm run dev`.

## Build for GitHub Pages

Run `PAGES_BASE=/eraatics-site/ npm run build`. Publish the contents of `dist/` to the Pages branch. The proposal is loaded on demand from `proposal.json`.
