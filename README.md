# The Height of x

Two fonts at the same size are not the same size. Measure real letters and see the decisions hiding inside every word.

**Live site:** https://vadym-rogynskyi.github.io/x-height-anatomy/

![Screenshot of The Height of x](cover.jpg)

## What it does

- Live measurements of six typefaces
- Same-size text made truly equal
- Overshoot microscope
- Counters filled in as you type
- Squint test for confusing letters

## How it is built

Plain HTML, CSS and JavaScript with no framework, no build step and no tracking. Fonts are open source and hosted in this repository. To run it locally, serve the folder (for example `python3 -m http.server`) and open `index.html`.

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and text |
| `style.css` | Layout, type and color |
| `app.js` | All the behaviour specific to this site |
| `kit.js` | Small helper functions |

Built by Vadym Rogynskyi with Claude.
