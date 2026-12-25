import { useEffect } from "react";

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
  useEffect(() => {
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

    // Hides new text that is off screen. All positions are read before
    // anything is marked, so the browser lays the page out at most once
    // rather than once per element.
    const scan = () => {
      const fresh = [...root.querySelectorAll(`main :is(${TEXT})`)].filter(
        (el) =>
          !("reveal" in el.dataset) &&
          !done.has(el) &&
          !el.closest(SKIP) &&
          el.textContent.trim(),
      );
      const rects = fresh.map((el) => el.getBoundingClientRect());
      const viewport = window.innerHeight;
      // Document order: an outer block is marked before the text inside it.
      fresh.forEach((el, i) => {
        // Only the outermost text block moves; nested ones ride along.
        if (el.parentElement?.closest("[data-reveal]")) return;
        // Text already on screen stays as it is: it is what the visitor
        // reads first, and hiding it now would make it flash.
        if (rects[i].top < viewport && rects[i].bottom > 0) {
          done.add(el);
          return;
        }
        el.dataset.reveal = "";
        io.observe(el);
      });
    };

    // Scan just after the next paint, in a task of its own. Only text that
    // is off screen at that moment gets hidden, and nobody can see it, so
    // nothing flashes. Scanning earlier (during React's commit or before the
    // paint) put the scan and a full page layout in the way of the first
    // paint: 50 to 90 ms more blocking on a phone and a later LCP.
    let frame = 0;
    let timer = 0;
    const schedule = () => {
      if (frame || timer) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        timer = setTimeout(() => {
          timer = 0;
          scan();
        });
      });
    };
    schedule();
    const mo = new MutationObserver(schedule);
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      mo.disconnect();
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);
}
