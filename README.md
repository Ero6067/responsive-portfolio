# Kris Lafrance — Portfolio

**Live site: [ero6067.github.io/responsive-portfolio](https://ero6067.github.io/responsive-portfolio/)**

The personal portfolio site of Kris Lafrance, a Vancouver-based quality designer and game developer. It shows who I am, where I've worked (The Coalition, Electronic Arts, Keywords Studios) and a selection of game and web projects, including a case study of the Unreal Engine game *Super Neon Colosseum*.

The look is neon arcade: deep navy, cyan glow, Dosis and Lato type, a Tokyo arcade photo behind the hero, and a split-screen menu that slides in from both sides.

## What's on the site

| Page | What it shows |
|---|---|
| **Home** (`index.html`) | Name, tagline and contact links over the arcade hero, then a featured work section with two highlighted projects |
| **About** (`about.html`) | Bio, skills, quick facts and an experience timeline |
| **Portfolio** (`work.html`) | Selected projects as cards with tags and links to the code |
| **Case study** (`case-super-neon-colosseum.html`) | The challenge, my role, process, screenshots and outcome for *Super Neon Colosseum* |
| **Contact** (`contact.html`) | Availability, what I'm open to, the email address with a copy button, and links to LinkedIn and GitHub |

## Built with

- **HTML, CSS and TypeScript**: the script is written in strict TypeScript and compiled to plain JavaScript. There are no frameworks or runtime libraries. TypeScript is the only development dependency.
- **Modern CSS**: custom properties, Grid, `clamp()` type scaling and scroll-snap for the screenshot carousel.
- **Native browser features**: inline SVG icons, and `inert` to keep the closed menu out of keyboard reach.
- **Responsive**: tested from 320px phones through tablets and laptops to 4K monitors, with touch-sized controls on touch screens.
- **Fast**: WebP images in phone and desktop sizes, a preloaded hero photo and no runtime libraries. The whole home page is about 0.3 MB.
- **Accessible**: keyboard navigation, visible focus styles, a skip link, descriptive alt text and `prefers-reduced-motion` support.

## Project structure

```
index.html                      Home
about.html                      About
work.html                       Portfolio
case-super-neon-colosseum.html  Case study (use as a template for more)
contact.html                    Contact
css/main.css                    All styles
src/main.ts                     Menu, header, carousel and copy-button behaviour (TypeScript source)
js/main.js                      Compiled from src/main.ts — don't edit by hand
img/                            Images: WebP for the site, JPG for link previews
package.json, tsconfig.json     TypeScript build setup
.github/dependabot.yml          Monthly TypeScript update check
CHANGELOG.md                    History of changes
```

## Run it locally

Open `index.html` in a browser. To test everything exactly as it behaves online, serve the folder instead:

```
npx serve .
```

## Develop

You need [Node.js](https://nodejs.org/) (LTS). Install TypeScript once:

```
npm install
```

Then edit `src/main.ts` and compile it:

| Command | What it does |
|---|---|
| `npm run build` | Compiles `src/main.ts` to `js/main.js` |
| `npm run watch` | Recompiles every time you save |
| `npm run typecheck` | Checks types without writing any files |

The compiled `js/main.js` is committed, so the site works on GitHub Pages with no build step. Run `npm run build` before each commit.

## Publish it

The site is published with GitHub Pages from the `master` branch, root folder (**Settings → Pages**). Every push to `master` updates the live site within a minute or two.

## Changelog

Every update is recorded in [CHANGELOG.md](CHANGELOG.md).

## Contact

- GitHub: [Ero6067](https://github.com/Ero6067)
- LinkedIn: [krislafrance](https://www.linkedin.com/in/krislafrance)
