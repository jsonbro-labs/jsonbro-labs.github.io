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
| `src/site.ts` | The projects: names, versions, status and addresses |
| `src/apps.ts` | What the pages of the three apps say |
| `src/shots.ts` | The pictures of the apps, and what is on them |
| `src/pages/[app].astro` | The page of an app: `/vscode/`, `/gui/` and `/tui/` |
| `src/pages/core.astro` | The page of the engine |
| `src/pages/projects.astro` | How to install each project |
| `src/components/Ways.astro` | The commands to install them |
| `src/components/Playground.astro` | The engine, to try out in the browser |
| `src/components/Field.astro`, `src/lib/field.ts` | The JSON behind the pages, and the mark that repairs it |
| `src/styles/global.css` | All styles, with the brand's colors at the top |
| `engine/` | The [core](https://github.com/jsonbro-labs/core) as WebAssembly |

## When something is released

- **A version or a status** changes in `src/site.ts`. If there is now something to download, also
  change `src/components/Ways.astro`.
- **The core:** change the tag in `engine/Cargo.toml` and in `Ways.astro`, then run
  `cargo update --manifest-path engine/Cargo.toml` and `pnpm build:engine`. That needs Rust with
  the `wasm32-unknown-unknown` target. The result is committed, so building the site doesn't.
  Then run the samples in `src/pages/core.astro` again.
- **The pictures** are the windows of the ones in the READMEs, 2028 by 1268. From a new one:

  ```sh
  magick ../gui/images/format.png -crop 2028x1268+72+296 +repage png:- |
    cwebp -q 95 -sharp_yuv -o src/assets/shots/gui-format.webp -- -
  ```

## Changing something else

- **Logos and icons** are copies from the [`branding`](https://github.com/jsonbro-labs/branding)
  repository. Change them there.
- **Fonts** are Archivo and IBM Plex Mono, cut down to Latin with `pyftsubset`. Both are under
  the SIL Open Font License. A character outside Latin needs a new subset.
- **The JSON behind the pages** is in `RECORDS`. Each repair has to be as long as what it
  repairs, so the layers line up. The build fails if one isn't, or if the result isn't JSON.
