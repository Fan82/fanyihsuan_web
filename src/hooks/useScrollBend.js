import { useEffect } from "react";

// Deepest bend, as a share of the element's size (√ of its area, so a phone
// card bends as gently as a desktop one)…
const MAX_BEND = 0.024;
// …and the scroll speed (px per second) that reaches it.
const FULL_SPEED = 1800;
// The spring between scroll and bend. More stiffness follows faster, less
// damping wobbles longer.
const STIFFNESS = 120;
const DAMPING = 12;

/**
 * Bows the top and bottom edges of every `[data-bend]` element inside
 * `rootRef` while the page scrolls, like a card pulled through the air: the
 * middle lags behind, then springs back when the scroll stops.
 *
 * It only reads the scroll position, so native scrolling and scroll snap are
 * untouched. Nothing runs while the page is still, and at rest no inline
 * style is left behind. Off under reduced motion.
 *
 * `[data-bending]` in collection.css does the other half of the work.
 */
export function useScrollBend(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let last = null; // { time, y } of the previous frame
    let bend = 0; // −1…1, share of the deepest bend; positive bows downwards
    let velocity = 0;

    const draw = () => {
      // Read every box before writing, so layout runs once per frame
      const cards = [...root.querySelectorAll("[data-bend]")].map((el) => ({
        el,
        box: el.getBoundingClientRect(),
        radius: parseFloat(getComputedStyle(el).borderTopLeftRadius),
      }));
      for (const { el, box, radius } of cards) {
        const onScreen = box.bottom > 0 && box.top < window.innerHeight;
        if (bend && onScreen) applyBend(el, box, radius, bend);
        else clearBend(el);
      }
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = null;
      bend = 0;
      velocity = 0;
      draw();
    };

    const step = (time) => {
      const y = window.scrollY;
      const previous = last;
      last = { time, y };
      frame = requestAnimationFrame(step);
      if (!previous) return; // speed needs two frames

      const elapsed = (time - previous.time) / 1000;
      if (elapsed <= 0) return;
      const moved = y - previous.y;
      // Half a screen in one frame is a link or Back jumping, not a scroll
      const speed =
        Math.abs(moved) < window.innerHeight / 2 ? moved / elapsed : 0;
      const pull = Math.max(-1, Math.min(1, speed / FULL_SPEED));

      const dt = Math.min(elapsed, 1 / 30); // stays stable on slow frames
      velocity += ((pull - bend) * STIFFNESS - velocity * DAMPING) * dt;
      bend += velocity * dt;

      const atRest =
        !pull && Math.abs(bend) < 0.01 && Math.abs(velocity) < 0.1;
      if (atRest) stop();
      else draw();
    };

    const onScroll = () => {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(step);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      stop();
    };
  }, [rootRef]);
}

function applyBend(el, { width, height }, radius, bend) {
  const media = el.firstElementChild;
  const bow = bend * MAX_BEND * Math.sqrt(width * height);
  el.dataset.bending = "";
  el.style.clipPath = `path("${bowedRect(width, height, radius, bow)}")`;
  // One edge now bulges past the box; grow the media just enough to fill it
  media.style.transformOrigin = bow > 0 ? "top" : "bottom";
  media.style.transform = `scale(${1 + Math.abs(bow) / height})`;
}

function clearBend(el) {
  if (!("bending" in el.dataset)) return;
  const media = el.firstElementChild;
  delete el.dataset.bending;
  el.style.clipPath = "";
  media.style.transformOrigin = "";
  media.style.transform = "";
}

/** Path of a rounded rectangle whose top and bottom edges bow by `bow` px. */
function bowedRect(width, height, radius, bow) {
  const corner = `A${radius} ${radius} 0 0 1`;
  // A quadratic curve only gets halfway to its control point, hence × 2
  return [
    `M${radius} 0`,
    `Q${width / 2} ${bow * 2} ${width - radius} 0`,
    `${corner} ${width} ${radius}`,
    `V${height - radius}`,
    `${corner} ${width - radius} ${height}`,
    `Q${width / 2} ${height + bow * 2} ${radius} ${height}`,
    `${corner} 0 ${height - radius}`,
    `V${radius}`,
    `${corner} ${radius} 0Z`,
  ].join("");
}
