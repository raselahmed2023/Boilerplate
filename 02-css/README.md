# Pure CSS

[English](README.md) | [বাংলা](README.bn.md)

A product grid and a seller's dashboard for an online shop, styled with plain CSS. There is no framework, no build step and no JavaScript. Both pages adapt to phones and large screens, and follow the device's light or dark theme.

## How to run

Double-click `index.html` to open it in your browser. There is nothing to install.

To use a local server instead, run this from the repository's root folder and open <http://localhost:8000/02-css/>:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

## Files

| File | What it contains |
|---|---|
| `index.html` | Product grid |
| `dashboard.html` | Today's numbers, latest orders and low stock |
| `styles/main.css` | Loads the files below and sets which one wins |
| `styles/tokens.css` | Colours, spacing and font sizes, for both themes |
| `styles/reset.css` | Removes surprising browser defaults |
| `styles/base.css` | Plain elements such as headings and links |
| `styles/layout.css` | Page structure, grids and breakpoints |
| `styles/components.css` | Header, button, card, table and other parts |
| `styles/utilities.css` | Small helper classes |
| `CONCEPTS.md` | Every CSS concept used here, explained |

## Try it

1. Make the browser window narrower and watch the grid go from four columns to one.
2. Switch your device to its dark theme.
3. Change `--color-primary` in `styles/tokens.css` and see every button change.

The "Add to cart" buttons don't do anything yet. The [JavaScript stack](../03-javascript/README.md) has a working cart.

## Use it in your project

1. Copy the `styles/` folder and link `styles/main.css` from your page.
2. Set your own colours, spacing and fonts in `tokens.css`, in both the light and dark blocks.
3. Delete the components you don't need.

For a busy website, combine the files into one with a build tool. `@import` makes the browser load `main.css` first and the others after it, which takes a little longer.
