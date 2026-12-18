import { useLayoutEffect } from "react";

// Site-wide text entrance: headings, paragraphs and list items fade in and
// rise a few pixels the first time they scroll into view. Text that is
// already on screen when it appears is left alone. Runs once per
// element, never under reduced motion, and skips places that already have
// their own entrance (Work articles, About [data-enter]) or are interactive
// (the Marker Merge demo, dialogs).

const TEXT = "h1, h2, h3, h4, p, li, blockquote, dt, dd, small, figcaption";
const SKIP =
  "nav, [role='dialog'], .fixed, .work-article, [data-enter], .mmd-card";
const STAGGER = 60; // ms between elements that enter together
const MAX_DELAY = 240;
const DURATION = 560; // matches --reveal-duration

export function useTextReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const root = document.getElementById("root");
    if (!root) return;
    // Elements that already played; their attributes are removed afterwards
    // so their own transitions (hover etc.) work again.
    const done = new WeakSet();
    const timers = new Set();

    const io = new IntersectionObserver(
      (entries) => {
        const shown = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        shown.forEach((entry, i) => {
          const el = entry.target;
          el.style.setProperty(
            "--reveal-delay",
            `${Math.min(i * STAGGER, MAX_DELAY)}ms`,
          );
          const delay = Math.min(i * STAGGER, MAX_DELAY);
          el.dataset.revealed = "";
          io.unobserve(el);
          done.add(el);
          const timer = setTimeout(() => {
            timers.delete(timer);
            delete el.dataset.reveal;
            delete el.dataset.revealed;
            el.style.removeProperty("--reveal-delay");
          }, delay + DURATION + 100);
          timers.add(timer);
        });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    // Mark new text before the browser paints it, so nothing flashes.
    const scan = () => {
      root.querySelectorAll(`main :is(${TEXT})`).forEach((el) => {
        if ("reveal" in el.dataset || done.has(el)) return;
        if (el.closest(SKIP)) return;
        // Only the outermost text block moves; nested ones ride along.
        if (el.parentElement?.closest("[data-reveal]")) return;
        if (!el.textContent.trim()) return;
        // Text already on screen shows at once: it is what the visitor
        // reads first, and hiding it would delay the page's first paint
        // of its main content (LCP).
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          done.add(el);
          return;
        }
        el.dataset.reveal = "";
        io.observe(el);
      });
    };

    scan();
    // Microtask timing: runs after React commits, before the next paint.
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);
}
