# Kris Lafrance — Portfolio

The personal portfolio site of Kris Lafrance, a Vancouver-based quality designer and game developer. It shows who I am, where I've worked (The Coalition, Electronic Arts, Keywords Studios) and a selection of game and web projects, including a case study of the Unreal Engine game *Super Neon Colosseum*.

The look is neon arcade: deep navy, cyan glow, Dosis and Lato type, a Tokyo arcade photo behind the hero, and a split-screen menu that slides in from both sides.

## What's on the site

| Page | What it shows |
|---|---|
| **Home** (`index.html`) | Name, tagline and contact links over the arcade hero, then a featured work section with three highlighted projects |
| **About** (`about.html`) | Bio, skills, quick facts and an experience timeline |
| **Portfolio** (`work.html`) | All projects as cards with tags and links to the code |
| **Case study** (`case-super-neon-colosseum.html`) | The challenge, my role, process, screenshots and outcome for *Super Neon Colosseum* |

## Built with

- **HTML, CSS and JavaScript only**: no frameworks, libraries or build step.
- **Modern CSS**: custom properties, Grid, `clamp()` type scaling and scroll-snap for the screenshot carousel.
- **Native browser features**: inline SVG icons, and `inert` to keep the closed menu out of keyboard reach.
- **Responsive**: tested from 320px phones through tablets and laptops to 4K monitors, with touch-sized controls on touch screens.
- **Accessible**: keyboard navigation, visible focus styles, a skip link, descriptive alt text and `prefers-reduced-motion` support.

## Project structure

```
index.html                      Home
about.html                      About
work.html                       Portfolio
case-super-neon-colosseum.html  Case study (use as a template for more)
css/main.css                    All styles
js/main.js                      Menu, header and carousel behaviour
img/                            Images (lowercase file names)
CHANGELOG.md                    History of changes
```

## Run it locally

Open `index.html` in a browser. To test everything exactly as it behaves online, serve the folder instead:

```
npx serve .
```

## Publish it

Turn on GitHub Pages under **Settings → Pages** and deploy from the `master` branch, root folder.

## Changelog

Every update is recorded in [CHANGELOG.md](CHANGELOG.md).

## Contact

- GitHub: [Ero6067](https://github.com/Ero6067)
- LinkedIn: [krislafrance](https://www.linkedin.com/in/krislafrance)
