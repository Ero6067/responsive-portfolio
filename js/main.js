// Kris Lafrance — Portfolio
// No dependencies (replaces jQuery + Popper + Bootstrap JS).

(() => {
	"use strict";

	/* ---------- Overlay menu ---------- */
	const menuBtn = document.querySelector(".menu-btn");
	const menu = document.getElementById("site-menu");

	if (menuBtn && menu) {
		const links = menu.querySelectorAll("a");

		const setMenu = (open) => {
			menuBtn.setAttribute("aria-expanded", String(open));
			menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
			menu.classList.toggle("show", open);
			menu.toggleAttribute("inert", !open);
			document.body.classList.toggle("menu-open", open);
			if (open) links[0]?.focus({ preventScroll: true });
		};

		setMenu(false);
		menuBtn.addEventListener("click", () =>
			setMenu(menuBtn.getAttribute("aria-expanded") !== "true")
		);

		document.addEventListener("keydown", (e) => {
			if (e.key === "Escape" && menu.classList.contains("show")) {
				setMenu(false);
				menuBtn.focus();
			}
		});

		// The overlay is mobile-only; close it if the window grows to desktop width
		const desktop = window.matchMedia("(min-width: 900px)");
		desktop.addEventListener("change", (e) => {
			if (e.matches) setMenu(false);
		});
	}

	/* ---------- Header background once the page scrolls ---------- */
	const header = document.querySelector(".site-header");
	if (header) {
		const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
	}

	/* ---------- Footer year (was hard-coded to 2019) ---------- */
	document.querySelectorAll("[data-year]").forEach((el) => {
		el.textContent = new Date().getFullYear();
	});

	/* ---------- Project dialogs ---------- */
	document.querySelectorAll("[data-open-dialog]").forEach((trigger) => {
		const dialog = document.getElementById(trigger.dataset.openDialog);
		if (!dialog || typeof dialog.showModal !== "function") return;
		trigger.addEventListener("click", () => dialog.showModal());
	});

	document.querySelectorAll("dialog").forEach((dialog) => {
		dialog.querySelectorAll("[data-close-dialog]").forEach((btn) =>
			btn.addEventListener("click", () => dialog.close())
		);
		// Click on the backdrop closes the dialog
		dialog.addEventListener("click", (e) => {
			if (e.target === dialog) dialog.close();
		});
	});

	/* ---------- Carousel (scroll-snap + buttons + dots) ---------- */
	document.querySelectorAll(".carousel").forEach((carousel) => {
		const track = carousel.querySelector(".carousel-track");
		const slides = [...track.children];
		const dotsWrap = carousel.parentElement.querySelector(".dots");
		let index = 0;

		const dots = slides.map((_, i) => {
			const dot = document.createElement("button");
			dot.type = "button";
			dot.setAttribute("aria-label", `Show image ${i + 1} of ${slides.length}`);
			dot.addEventListener("click", () => go(i));
			dotsWrap?.appendChild(dot);
			return dot;
		});

		const mark = (i) => {
			index = i;
			dots.forEach((d, n) => d.setAttribute("aria-current", String(n === i)));
		};

		const go = (i) => {
			const next = (i + slides.length) % slides.length;
			track.scrollTo({ left: track.clientWidth * next });
			mark(next);
		};

		carousel.querySelector(".prev")?.addEventListener("click", () => go(index - 1));
		carousel.querySelector(".next")?.addEventListener("click", () => go(index + 1));

		track.addEventListener(
			"scroll",
			() => {
				const i = Math.round(track.scrollLeft / track.clientWidth);
				if (i !== index) mark(i);
			},
			{ passive: true }
		);

		track.addEventListener("keydown", (e) => {
			if (e.key === "ArrowRight") go(index + 1);
			if (e.key === "ArrowLeft") go(index - 1);
		});

		mark(0);
	});
})();
