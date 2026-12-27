import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

// The entrance runs once per page load, like the Work sections (see Work.jsx):
// a reload replays it, coming back from a case study doesn't.
let hasRisen = false;

/**
 * HeroName — the giant greeting on Home.
 *
 * On load its letters rise one by one from behind the baseline.
 *
 * Splitting a heading into one box per letter loses its kerning and line
 * breaks, so the real text is left alone. It turns invisible while a copy,
 * one box per letter at the exact spot the browser placed it, does the
 * moving. When the last letter lands the copy goes away.
 *
 * Speed, order and easing live in collection.css (`--rise-*`).
 * Render it with `key={language}` so switching language ends the entrance.
 */
export default function HeroName({ text }) {
  const nameRef = useRef(null);
  const textRef = useRef(null);
  const [letters, setLetters] = useState(null);

  // Start in the next frame. That is still before the first paint, so the
  // finished name never flashes. And a background tab gets no frames until
  // someone looks at it, so the entrance waits for them.
  useLayoutEffect(() => {
    if (hasRisen) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const frame = requestAnimationFrame(() => {
      hasRisen = true;
      const measured = measureLetters(nameRef.current, textRef.current.firstChild);
      flushSync(() => setLetters(measured));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useLayoutEffect(() => {
    if (!letters) return undefined;

    // The dot's endless trace never finishes, so leave it out.
    const entrance = nameRef.current
      .getAnimations({ subtree: true })
      .filter((a) => a.effect.getComputedTiming().endTime !== Infinity);
    Promise.allSettled(entrance.map((a) => a.finished)).then(() =>
      setLetters(null),
    );

    // The real text reflows under the copy; keep the letters on top of it.
    const onResize = () => {
      const measured = measureLetters(nameRef.current, textRef.current.firstChild);
      setLetters((current) => current && measured);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [letters]);

  return (
    <h1
      ref={nameRef}
      className="home-hero__name"
      data-rising={letters ? "" : undefined}
      style={letters ? { "--rise-count": letters.length } : undefined}
    >
      <span ref={textRef} className="home-hero__text">
        {text}
      </span>
      <span className="home-hero__dot" aria-hidden="true">
        <span className="home-hero__dot-static">.</span>
        {/* A dash tracing a square, after useanimations "loading-v3" (MIT) */}
        <svg className="home-hero__loader" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 3V21H21V3Z"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {letters?.map(({ char, left, top }, i) => (
        <span
          key={i}
          className="home-hero__letter"
          aria-hidden="true"
          style={{ left, top, "--rise-index": i }}
        >
          <span>{char}</span>
        </span>
      ))}
    </h1>
  );
}

/**
 * Where the browser placed each visible character, relative to the heading.
 *
 * Vertically only the line matters: a copy with the heading's own line height
 * then lands on the same baseline. (The character's box can't be used, its
 * height depends on which font drew it.)
 */
function measureLetters(heading, textNode) {
  const lineHeight = parseFloat(getComputedStyle(heading).lineHeight);
  const { left: startX } = heading.getBoundingClientRect();
  const range = document.createRange();
  const letters = [];
  let index = 0;
  let firstTop = null;
  for (const char of textNode.data) {
    range.setStart(textNode, index);
    index += char.length;
    range.setEnd(textNode, index);
    if (!char.trim()) continue;
    const box = range.getBoundingClientRect();
    firstTop ??= box.top;
    const line = Math.round((box.top - firstTop) / lineHeight);
    letters.push({ char, left: box.left - startX, top: line * lineHeight });
  }
  return letters;
}
