# farewell-page

A small static farewell page. It opens with a short pop-up message and then shows an embedded Instagram Reel.

## Files

- `index.html` - page structure, pop-up text, Reel embed and fallback button
- `style.css` - layout, colors and animations
- `script.js` - pop-up behavior and loading of Instagram's official embed script

## Change the pop-up message

Edit the `modal__title` and `modal__text` elements in `index.html`.

## Run locally

From this folder, start any static web server, for example:

```
python -m http.server 8080
```

Then open http://localhost:8080 in a browser.

## Hosting

Published with GitHub Pages from the `main` branch, root folder.

## Privacy

No backend, analytics, tracking or cookies of its own. Instagram's embed script is loaded only after the pop-up is dismissed and is subject to Instagram's own policies.
