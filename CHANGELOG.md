# Changelog

Every update to this site is recorded here, newest first.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/):

- **Major** (3.0.0): a redesign or a change to how the site is built
- **Minor** (2.1.0): new pages, sections or projects
- **Patch** (2.0.1): fixes, copy edits and small tweaks

Each entry groups changes under **Added**, **Changed**, **Fixed**, **Removed** or **Security**.

## [Unreleased]

Changes waiting for the next release go here.

## [3.2.6] - 2026-12-25

### Fixed
- The Super Neon Colosseum carousel shows every screenshot at 16:9. The images kept the height from their HTML attributes, which left a large gap under the first one on desktop and cropped them all to narrow strips on phones.
- Removed the "Activate Windows" watermark from the arena screenshot (`snc-02`) and the title screen (`snc-cover`), including the link preview image (`og-snc.jpg`).

## [3.2.5] - 2026-12-25

### Changed
- Featured Work on the home page shows its two projects as equal-width cards with matching image heights, instead of one large card beside two stacked ones.

### Removed
- eCom Shop, Event Booking, PlayConnect and Retro Space Shooter from the Work page, and Event Booking from the home page, so the site focuses on Super Neon Colosseum and Tabletop Roster for now. The removed cards are still in the v3.2.4 tag.

## [3.2.4] - 2026-12-21

### Changed
- TypeScript 7.0.2 → 7.1.2, the site's only development package. The compiled `js/main.js` is exactly the same, so nothing changes for visitors.

## [3.2.3] - 2026-12-21

### Added
- A **Live site** button on the Tabletop Roster card, opening https://ero6067.github.io/tabletop-roster/.

### Changed
- The Marvel: Crisis Protocol List Builder card on the home and Work pages is now **Tabletop Roster**, the project's new name. Its description covers both games it tracks (Marvel: Crisis Protocol and StarCraft), the Work page's tags match today's stack (React, TypeScript, React Router, Vite, Vitest; no more Express, Node.js or React Bootstrap), and its Code links point at the renamed repository, github.com/Ero6067/tabletop-roster.
- On the home page's Featured Work, Tabletop Roster is now the first of the smaller projects, above Event Booking.

## [3.2.2] - 2026-12-14

### Changed
- The Work page shows one large project per row instead of three, with bigger titles, text and cover lettering, so a short project list fills the page.
- On screens wider than 768px each card puts the image beside the details. The image takes 55% of the card, stays at least 16:10 and fills the full card height. On smaller screens the image sits above the details.

## [3.2.1] - 2026-12-08

### Removed
- Wwise from the About page's Development skills. It's still mentioned where it describes the 2017 Super Neon Colosseum work.

## [3.2.0] - 2026-12-08

### Added
- A Contact page (`contact.html`) in a two-column layout: an "Open to new roles" badge with a pulsing status dot, what I'm open to, location and work style, the email address with **Send an email** and **Copy address** buttons, and cards linking to LinkedIn and GitHub.
- A copy-to-clipboard script in `src/main.ts`. It confirms the copy on screen and to screen readers, and if the browser blocks clipboard access it selects the address so it can be copied by hand.
- A "Let's talk" band above the footer on every other page, linking to the Contact page.
- A ready-made résumé card on the Contact page, commented out until a PDF is added.

### Changed
- The Contact links in the header and menu, and the About page's **Get in touch** button, now open the Contact page instead of an email app.
- With reduced motion turned on, looping animations (the scroll cue and the status dot) now stop instead of flickering.

## [3.1.2] - 2026-12-08

### Changed
- The contact email is now me@krislafrance.com on every page: the home page address, the Contact links in the header and menu, the email icons and the About page's "Get in touch" button.

## [3.1.1] - 2026-12-08

### Added
- A link to the live site at the top of the README.

### Changed
- The README's publish section now describes the live GitHub Pages setup.

## [3.1.0] - 2026-12-08

The site is lighter and faster. Images went from about 1.7 MB to about 0.5 MB, and scrolling repaints less.

### Added
- WebP versions of every image, with 640px and 1280px sizes for screenshots so phones download the smaller one (`srcset` and `sizes`).
- Three sizes of the arcade photo (1280, 1920 and 2560px), chosen by screen width, and a preload on the home page so it starts downloading straight away.
- Link-preview tags (`og:url`, `og:image`, `twitter:card`) on every page, using full addresses on GitHub Pages, plus 1200px JPG preview images (`og-home.jpg`, `og-snc.jpg`).
- `.github/dependabot.yml` to keep TypeScript up to date with a monthly check.

### Changed
- The page backdrop and the arcade photo now sit on a fixed layer instead of using `background-attachment: fixed`, which the browser repainted on every scroll. The photo now stays still on phones too.
- Every image has a width and height, so the page no longer jumps while images load.
- The header logo uses an 80px image instead of the 250px one.

### Removed
- The original JPG and PNG images (still in the git history).
- Unused project dialog styles from `css/main.css`.

## [3.0.0] - 2026-12-07

The site's script is now written in TypeScript. Nothing changes for visitors.

### Added
- `src/main.ts`: the site's script in strict TypeScript, split into typed functions for the menu, header, footer year and carousel.
- `package.json` with `build`, `watch` and `typecheck` scripts, and TypeScript 7.0.2 as the only development dependency.
- `tsconfig.json` with strict settings (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, no unused locals or parameters), compiling `src/` to `js/`.
- A Develop section in the README covering setup and build commands.

### Changed
- `js/main.js` is now compiled from `src/main.ts` and committed, so GitHub Pages still serves the site with no build step.

### Fixed
- The footer year assigned a number to `textContent`. It's now a string.
- The carousel no longer throws if its track or parent element is missing, or divides by zero when the track has no width.
- Strict type checking flagged 18 issues in the old JavaScript. The TypeScript version has none.

### Removed
- Unused project dialog code from the script (no page uses a dialog since 2.0.0).

## [2.0.1] - 2026-12-07

### Added
- `CHANGELOG.md` to record every update to the site.

### Changed
- Rewrote `README.md` as a summary of the project: what the site is, its pages, how it's built, its structure, and how to run and publish it.

## [2.0.0] - 2026-12-07

A full redesign. It keeps the original look and rebuilds the site with no dependencies.

### Added
- Header navigation on wide screens (900px and up). The slide-in menu is now for phones and tablets.
- A featured work section on the home page: Super Neon Colosseum, Event Booking and the Marvel: Crisis Protocol List Builder.
- A case study page for Super Neon Colosseum: challenge, role, process, screenshot carousel, outcome and lessons.
- An experience timeline on the About page: The Coalition, Electronic Arts, Keywords Studios, Rain City Games and Vancouver Film School.
- Projects from GitHub: Marvel: Crisis Protocol List Builder, eCom Shop, Event Booking, PlayConnect and Retro Space Shooter.
- Generated neon covers for projects without screenshots.
- Meta descriptions, Open Graph tags, a favicon and theme colour on every page.
- Accessibility: a skip link, a real menu `<button>` with `aria-expanded`, Escape to close the menu, `inert` on the closed menu, visible focus styles, descriptive alt text, `rel="noopener"` on new-tab links and `prefers-reduced-motion` support.
- Responsive layouts for every common screen, from 320px phones and phones in landscape to tablets and 4K monitors, with roughly 44px tap targets on touch screens.

### Changed
- The site now lives at the repo root instead of `dist/`.
- Styles are plain CSS with custom properties instead of Sass.
- The About page reflects current experience in quality and game development, with two skill groups.
- Super Neon Colosseum details now give the full role: gameplay, UI and audio programmer, built in Unreal Engine 4 with C++ and Wwise.
- The Super Neon Colosseum screenshot slideshow moved to the case study page and uses CSS scroll-snap instead of Bootstrap's carousel.
- Image file names are lowercase.
- The footer year updates itself.

### Fixed
- Unclosed `<h1>`, `<span>` and `<h2>` tags on the About page.
- An `<h3>` nested inside an `<h2>` on the home page.
- Logo images that failed to load on case-sensitive hosts such as GitHub Pages.
- Invalid CSS values (`background: …, 0.5` and `font-weight: 300px`).
- Keyboard focus outlines that were hidden by `button:focus { outline: none }`.
- Dead placeholder links (`href="#"`) on four project cards, and a duplicated project image.
- The broken retail calculator link, which pointed at a missing submodule.

### Removed
- Bootstrap 4, jQuery, Popper and Font Awesome.
- The `node-sass` build, `package.json` and `package-lock.json`.
- The `scss/` source folder and `dist/` build folder.
- The `retail-calculator` git submodule.
- Unused images: stock project photos, the old screenshot, banner background and duplicate logos.

### Security
- Removing `package.json` and `package-lock.json` removes the source of the 64 Dependabot alerts (5 critical, 37 high, 22 moderate) raised against the old node-sass dependency tree.

## [1.0.0] - 2019-10-07

The original site, built between May and October 2019.

### Added
- Home, About and Work pages with a split-screen slide-in menu.
- Sass source compiled with `node-sass`, using CSS Grid layouts.
- Super Neon Colosseum project with a Bootstrap modal and carousel.
- Font Awesome icons and links to LinkedIn and GitHub.

[Unreleased]: https://github.com/Ero6067/responsive-portfolio/compare/v3.2.6...HEAD
[3.2.6]: https://github.com/Ero6067/responsive-portfolio/compare/v3.2.5...v3.2.6
[3.2.5]: https://github.com/Ero6067/responsive-portfolio/compare/v3.2.4...v3.2.5
[3.2.4]: https://github.com/Ero6067/responsive-portfolio/compare/v3.2.3...v3.2.4
[3.2.3]: https://github.com/Ero6067/responsive-portfolio/compare/v3.2.2...v3.2.3
[3.2.2]: https://github.com/Ero6067/responsive-portfolio/compare/v3.2.1...v3.2.2
[3.2.1]: https://github.com/Ero6067/responsive-portfolio/compare/v3.2.0...v3.2.1
[3.2.0]: https://github.com/Ero6067/responsive-portfolio/compare/v3.1.2...v3.2.0
[3.1.2]: https://github.com/Ero6067/responsive-portfolio/compare/v3.1.1...v3.1.2
[3.1.1]: https://github.com/Ero6067/responsive-portfolio/compare/v3.1.0...v3.1.1
[3.1.0]: https://github.com/Ero6067/responsive-portfolio/compare/v3.0.0...v3.1.0
[3.0.0]: https://github.com/Ero6067/responsive-portfolio/compare/v2.0.1...v3.0.0
[2.0.1]: https://github.com/Ero6067/responsive-portfolio/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/Ero6067/responsive-portfolio/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/Ero6067/responsive-portfolio/releases/tag/v1.0.0
