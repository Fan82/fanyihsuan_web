import { useEffect, useRef } from "react";
import { tx, useLanguage } from "../i18n/LanguageContext";

/**
 * ProjectVideo — a project's video in place of its image.
 *
 *   work  Home Work section: muted loop, no controls. Plays only while on
 *         screen so several sections never decode at once.
 *   hero  Case study: muted autoplay once, with controls so the voice-over
 *         can be turned on.
 *   figure  A clip inside a case study section: muted loop, no controls,
 *         plays only while on screen, shows `video.poster` until then.
 *
 * Under reduced motion nothing autoplays; the controls are shown instead.
 * A clip that stands in for a photo sets `video.still`: that picture is shown
 * instead, without controls, and also when the browser refuses to autoplay
 * (iPhone Low Power Mode).
 * Playback is started from JS because React doesn't write the `muted`
 * attribute, which some browsers check before allowing autoplay.
 */
export default function ProjectVideo({
  video,
  variant = "work",
  eager = false,
  className = "",
  onError,
}) {
  const { language } = useLanguage();
  const ref = useRef(null);
  const isWork = variant === "work";
  // Figure clips loop silently on screen, like the Work section.
  const loops = isWork || variant === "figure";
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const still = reduced ? video.still : undefined;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return undefined;
    el.muted = true;
    const play = () =>
      el.play().catch((error) => {
        if (video.still && error.name === "NotAllowedError") {
          el.poster = video.still;
        }
      });

    if (!loops) {
      play();
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) play();
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [loops, reduced, video.still]);

  return (
    <video
      ref={ref}
      className={className}
      // Without a poster, #t=0.1 shows a real frame before playback.
      src={video.poster ? video.src : `${video.src}#t=0.1`}
      poster={still ?? video.poster}
      aria-label={tx(video.label, language)}
      muted
      playsInline
      loop={loops}
      controls={!still && (!loops || reduced)}
      preload={still ? "none" : eager || !loops ? "auto" : "metadata"}
      onError={onError}
    />
  );
}
