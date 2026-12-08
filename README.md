# Kris Lafrance — Portfolio (redesign)

Responsive portfolio for web, UX and game work. It keeps the original look: navy and cyan, Dosis/Lato, the Tokyo arcade hero and the split-screen slide-in menu. It's rebuilt with no dependencies.

## Run it

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

There is no build step. The site is plain HTML, CSS (custom properties) and JS.

## Pages

- `index.html`: hero plus a featured work section
- `about.html`
- `work.html`: all projects
- `case-super-neon-colosseum.html`: case study. Dashed magenta "To fill in" blocks mark content to write. Copy this file to make case studies for other projects.

Wide screens (900px and up) show the links in the header. Smaller screens use the slide-in overlay menu.

## What changed from the original

**Fixes**
- `about.html`: unclosed `<h1>`, `<span>` and `<h2>` broke the page structure.
- `index.html`: an `<h3>` sat inside an `<h2>`, which is invalid HTML.
- Images were case-mismatched (`Logo_250.png` vs `logo_250.png`, `Logo_150.jpg` vs `logo_150.jpg`). They broke on Linux hosts such as GitHub Pages. Every file name is lowercase now.
- Invalid CSS: `background: …, 0.5` and `font-weight: 300px`. Unused `job1`–`job3` grid areas were removed.
- The `button:focus { outline: none }` rule hid keyboard focus. It's replaced with `:focus-visible` styling.
- The retail calculator link pointed at a git submodule path that 404s. That card has been replaced by the eCom Shop project.
- Four placeholder cards (`href="#"`, one duplicated image) are replaced with real projects.
- The footer year is no longer hard-coded to 2019.
- `node-sass` is deprecated and does not install on current Node. The Sass pipeline is replaced with plain CSS, so there's no build step.

**Removed dependencies:** Bootstrap 4, jQuery, Popper and Font Awesome. The modal is a native `<dialog>`, the carousel uses CSS scroll-snap, and the icons are inline SVG.

**Accessibility:** the menu button is a real `<button>` with `aria-expanded`, Escape closes the menu, the closed menu is `inert`, and there's a skip link, descriptive alt text, `rel="noopener"` on new-tab links and `prefers-reduced-motion` support.

**SEO:** meta descriptions, Open Graph tags, a favicon and theme-color.
