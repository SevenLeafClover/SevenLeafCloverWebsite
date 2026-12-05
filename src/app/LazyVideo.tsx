import { useEffect, useRef, useState } from "react";

type Source = { src: string; type: string };

type LazyVideoProps = {
  sources: Source[];
  poster: string;
  className?: string;
  label?: string;
};

/**
 * Muted, looping background-style video that only downloads once it is
 * near the viewport, and pauses when it scrolls out of view.
 * Respects prefers-reduced-motion by showing only the poster.
 */
export default function LazyVideo({ sources, poster, className, label }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [reducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const video = ref.current;
    if (!video || reducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          if (video.currentSrc) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Sources are appended after the first intersection: tell the element to pick one up.
  useEffect(() => {
    const video = ref.current;
    if (!load || !video) return;
    video.load();
    video.play().catch(() => {});
  }, [load]);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
    >
      {load && sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
    </video>
  );
}
