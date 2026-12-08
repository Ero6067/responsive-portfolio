// Kris Lafrance — Portfolio
// Source for js/main.js. Edit this file, then run `npm run build`.
// No runtime dependencies: compiled to a plain script loaded with `defer`.

(() => {
	"use strict";

	/** Width at which the header links replace the overlay menu (matches main.css). */
	const DESKTOP_QUERY = "(min-width: 900px)";

	/** Scroll distance in px before the header gets its solid background. */
	const HEADER_SCROLL_OFFSET = 24;

	/* ---------- Overlay menu ---------- */
	function initMenu(): void {
		const menuBtn = document.querySelector<HTMLButtonElement>(".menu-btn");
		const menu = document.getElementById("site-menu");
		if (!menuBtn || !menu) return;

		const firstLink = menu.querySelector<HTMLAnchorElement>("a");

		const setMenu = (open: boolean): void => {
			menuBtn.setAttribute("aria-expanded", String(open));
			menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
			menu.classList.toggle("show", open);
			menu.toggleAttribute("inert", !open);
			document.body.classList.toggle("menu-open", open);
			if (open) firstLink?.focus({ preventScroll: true });
		};

		const isOpen = (): boolean => menuBtn.getAttribute("aria-expanded") === "true";

		setMenu(false);
		menuBtn.addEventListener("click", () => setMenu(!isOpen()));

		document.addEventListener("keydown", (e: KeyboardEvent) => {
			if (e.key === "Escape" && isOpen()) {
				setMenu(false);
				menuBtn.focus();
			}
		});

		// The overlay is mobile-only; close it if the window grows to desktop width
		window.matchMedia(DESKTOP_QUERY).addEventListener("change", (e: MediaQueryListEvent) => {
			if (e.matches) setMenu(false);
		});
	}

	/* ---------- Header background once the page scrolls ---------- */
	function initHeader(): void {
		const header = document.querySelector<HTMLElement>(".site-header");
		if (!header) return;

		const onScroll = (): void => {
			header.classList.toggle("scrolled", window.scrollY > HEADER_SCROLL_OFFSET);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
	}

	/* ---------- Footer year ---------- */
	function initYear(): void {
		const year = String(new Date().getFullYear());
		document.querySelectorAll<HTMLElement>("[data-year]").forEach((el) => {
			el.textContent = year;
		});
	}

	/* ---------- Carousel (scroll-snap + buttons + dots) ---------- */
	function initCarousel(carousel: HTMLElement): void {
		const track = carousel.querySelector<HTMLElement>(".carousel-track");
		if (!track) return;

		const slides = Array.from(track.children);
		if (slides.length === 0) return;

		const dotsWrap = carousel.parentElement?.querySelector<HTMLElement>(".dots") ?? null;
		let index = 0;

		const mark = (i: number): void => {
			index = i;
			dots.forEach((dot, n) => dot.setAttribute("aria-current", String(n === i)));
		};

		const go = (i: number): void => {
			const next = (i + slides.length) % slides.length;
			track.scrollTo({ left: track.clientWidth * next });
			mark(next);
		};

		const dots: HTMLButtonElement[] = slides.map((_, i) => {
			const dot = document.createElement("button");
			dot.type = "button";
			dot.setAttribute("aria-label", `Show image ${i + 1} of ${slides.length}`);
			dot.addEventListener("click", () => go(i));
			dotsWrap?.appendChild(dot);
			return dot;
		});

		carousel.querySelector<HTMLButtonElement>(".prev")?.addEventListener("click", () => go(index - 1));
		carousel.querySelector<HTMLButtonElement>(".next")?.addEventListener("click", () => go(index + 1));

		track.addEventListener(
			"scroll",
			() => {
				if (track.clientWidth === 0) return;
				const i = Math.round(track.scrollLeft / track.clientWidth);
				if (i !== index) mark(i);
			},
			{ passive: true }
		);

		track.addEventListener("keydown", (e: KeyboardEvent) => {
			if (e.key === "ArrowRight") go(index + 1);
			if (e.key === "ArrowLeft") go(index - 1);
		});

		mark(0);
	}

	initMenu();
	initHeader();
	initYear();
	document.querySelectorAll<HTMLElement>(".carousel").forEach(initCarousel);
})();
