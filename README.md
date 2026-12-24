# jsonbro-labs.github.io

The website of [JSONBro Labs](https://github.com/jsonbro-labs), at <https://jsonbro-labs.github.io>.
Built with [Astro](https://astro.build).

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # checks the types, then builds into dist/
```

Work on `develop`. Merging into `main` publishes the site.

| File | Holds |
|---|---|
| `src/site.ts` | The projects: names, icons and addresses |
| `src/pages/index.astro` | The home page |
| `src/pages/projects.astro` | How to install each project |
| `src/lib/field.ts` | The JSON behind the pages, and how it is repaired |
| `src/components/Field.astro` | The mark that repairs what it passes over |
| `src/styles/global.css` | All styles, with the brand's colors at the top |

## Changing something

- **Logos and icons** are copies from the [`branding`](https://github.com/jsonbro-labs/branding)
  repository. Change them there.
- **Fonts** are Archivo and IBM Plex Mono, cut down to Latin with `pyftsubset`. Both are under
  the SIL Open Font License. A character outside Latin needs a new subset.
- **The JSON behind the pages** is in `RECORDS`. Each repair has to be as long as what it
  repairs, so the layers line up. The build fails if one isn't, or if the result isn't JSON.
- **The terminal** on the home page is a real capture. `scripts/terminal-to-html.py` says how to
  make a new one.
- **A project's own page** is a file in `src/pages`, such as `tui.astro`, served at `/tui/`.
