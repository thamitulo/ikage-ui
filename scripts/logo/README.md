# iKage logo: "circle of turns"

Six members holding hands around the shared pool (gold). The gold member is the one whose turn it is to be
paid. Navy from the app's palette (`--brand-600` to `--brand-900`), gold `#f4b63f`, wordmark Inter 800.

Files (src/assets/brand/v2/):

| File | Use |
|---|---|
| `ikage-mark.svg` | the mark on its rounded tile: toolbar, mobile header, press download |
| `ikage-symbol.svg` | the circle alone, navy, for light backgrounds |
| `ikage-logo.svg`, `ikage-logo-white.svg` | mark + wordmark, for light / dark backgrounds |
| `ikage-icon-square.svg`, `icons/icon-*.png` | app icons, full-bleed (iOS and Android round the corners) |
| `ikage-favicon.svg`, `favicon.ico` | 16-48 px: heads and pool only, the arms blur that small |

The wordmark SVGs use live text (Inter); for print, use `png/ikage-logo*.png` or outline the text.

Redraw: `python scripts/logo/make_logo.py <out-dir>`, then render PNGs with
`sh scripts/logo/render.sh <svg> <png> <width> <height> [background]` (headless Chrome).
