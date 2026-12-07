# juanv.dev

Personal site of Juan Víctor González, ServiceNow Technical Lead. Built with Astro and deployed to GitHub Pages on every push to `main`.

- `src/i18n/content.ts`: all copy, in English and Spanish. Edit text here.
- `src/components/Site.astro`: the page (sections, styles, theme toggle and "How I work" tabs).
- `src/pages/index.astro` (English, `/`) and `src/pages/es.astro` (Spanish, `/es`).

```sh
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static output in dist/
```
