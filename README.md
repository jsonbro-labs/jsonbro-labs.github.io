# jsonbro-labs.github.io

The website of [JSONBro Labs](https://github.com/jsonbro-labs), at <https://jsonbro-labs.github.io>.

Plain HTML, CSS and one small script. There is nothing to build: GitHub Pages serves the
`main` branch as it is.

```sh
python3 -m http.server 4173
```

Then open <http://localhost:4173>. Opening `index.html` as a file doesn't work, because
browsers don't load a script module or a mask from one.

| File | Holds |
|---|---|
| `index.html` | The page |
| `assets/css/site.css` | All styles, with the brand's colors at the top |
| `assets/js/field.js` | The JSON behind the hero, and the mark that repairs it |
| `scripts/terminal-to-html.py` | Turns a capture of the terminal app into the HTML on the page |

## Changing something

- **Logos and icons** in `assets/img` are copies from the
  [`branding`](https://github.com/jsonbro-labs/branding) repository. Change them there.
- **Fonts** are Archivo and IBM Plex Mono, cut down to Latin with `pyftsubset`. Both are under
  the SIL Open Font License. A character outside Latin needs a new subset.
- **The JSON in the hero** is in `RECORDS`. Each repair has to be as long as what it repairs,
  so the two layers line up. The comment at the top of the file says how.
- **A project's own page** goes in a folder of its own, such as `tui/index.html`, which is then
  served at `/tui/`.
