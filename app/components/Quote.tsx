"use client";
import { Fragment, useCallback, useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";

const WORDS =
  "I grew up in Kashmir and live in Saarbrücken. I'm curious about how things work, and I build things of my own".split(" ");

// Face position and size in /hero-photo.webp, as fractions of the image (radius is relative to height)
const PHOTO = { width: 1448, height: 1086, faceX: 0.54, faceY: 0.41, faceRadius: 0.4 };
// Rim width as a share of the circle radius
const RIM = 0.08;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (onChange: () => void) => {
  const query = matchMedia(reducedQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// Same serif as the name in the hero marquee
const inSerif = (word: string) =>
  word === "Kashmir" ? <span className="font-(family-name:--font-cormorant-sc) font-semibold text-[1.15em]">{word}</span> : word;

function Word({ children, index, progress }: { children: ReactNode; index: number; progress: MotionValue<number> }) {
  // A function, not input/output ranges: ranges run on a native scroll timeline that dims words again past the end
  const opacity = useTransform(progress, (v) => 0.15 + 0.85 * clamp(((v - 0.2) / 0.6) * WORDS.length - index));
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

/** Pins the hero while it shrinks into a circle around the face, landing as the full stop of the line below it. */
export function HeroQuote({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const reduced = useSyncExternalStore(subscribeReduced, () => matchMedia(reducedQuery).matches, () => false);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  const draw = useCallback((progress: number) => {
    const el = layer.current;
    const circle = disc.current;
    if (!el || !circle || !frame.current || !dot.current) return;
    const k = reduced ? 0 : clamp(progress / 0.85);
    el.inert = k > 0.5;
    el.style.pointerEvents = k > 0 ? "none" : "";
    el.style.setProperty("--hero-text", String(1 - clamp(k / 0.3)));
    // Past the top, the circle stands in for the hero's own photo and background
    if (k > 0) {
      el.style.setProperty("--hero-photo", "0");
      el.style.setProperty("--hero-bg", "transparent");
    } else {
      el.style.removeProperty("--hero-photo");
      el.style.removeProperty("--hero-bg");
    }
    circle.style.opacity = k > 0 ? "1" : "0";

    const width = el.offsetWidth;
    const height = el.offsetHeight;
    // Mirrors the hero image's object-fit and object-position, so the handover is invisible
    const fit = (width > 2040 ? Math.min : Math.max)(width / PHOTO.width, height / PHOTO.height);
    const x = (width - PHOTO.width * fit) * 0.5 + PHOTO.faceX * PHOTO.width * fit;
    const y = (height - PHOTO.height * fit) * 0.3 + PHOTO.faceY * PHOTO.height * fit;

    const frameBox = frame.current.getBoundingClientRect();
    const dotBox = dot.current.getBoundingClientRect();
    const dx = dotBox.left - frameBox.left + dotBox.width / 2 - x;
    const dy = dotBox.top - frameBox.top + dotBox.height / 2 - y;

    const m = smooth(k);
    const faceRadius = PHOTO.faceRadius * PHOTO.height * fit;
    const coverRadius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
    const scale = (dotBox.width / 2 / faceRadius) ** m;
    const radius = (coverRadius + (faceRadius - coverRadius) * m) * scale;
    const photoWidth = PHOTO.width * fit * scale;
    const photoHeight = PHOTO.height * fit * scale;
    const tint = smooth(clamp((k - 0.45) / 0.5));

    circle.style.width = circle.style.height = `${radius * 2}px`;
    circle.style.left = `${x + dx * m - radius}px`;
    circle.style.top = `${y + dy * m - radius}px`;
    circle.style.backgroundSize = `${photoWidth}px ${photoHeight}px`;
    circle.style.backgroundPosition = `${radius - PHOTO.faceX * photoWidth}px ${radius - PHOTO.faceY * photoHeight}px`;
    const color = `color-mix(in srgb, var(--dot) ${tint * 100}%, var(--page))`;
    circle.style.backgroundColor = color;
    circle.style.boxShadow = `inset 0 0 0 ${radius * RIM * tint}px ${color}`;
  }, [reduced]);

  useMotionValueEvent(scrollYProgress, "change", draw);

  useEffect(() => {
    const observer = new ResizeObserver(() => draw(scrollYProgress.get()));
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, [draw, scrollYProgress]);

  const last = WORDS.length - 1;
  const fullStop = (
    <span
      ref={dot}
      aria-hidden="true"
      className={`ml-[0.28em] inline-block size-[0.74em] rounded-full align-[-0.1em] ${
        reduced
          ? "border-2 border-zinc-800 dark:border-zinc-100 bg-zinc-800 dark:bg-zinc-100 bg-origin-border bg-[url(/hero-photo.webp)] bg-[length:167%] bg-[position:60%_5%]"
          : ""
      }`}
    />
  );

  const line = (
    <div className="max-w-7xl mx-auto w-full px-6 md:px-10">
      <p className="max-w-4xl text-3xl md:text-5xl font-medium tracking-tight leading-snug md:leading-snug text-[#303030] dark:text-zinc-50">
        {reduced ? (
          <>
            {WORDS.map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                {inSerif(word)}
              </Fragment>
            ))}
            {fullStop}
          </>
        ) : (
          WORDS.map((word, i) => (
            <span key={i} className={i === last ? "whitespace-nowrap" : undefined}>
              <Word index={i} progress={scrollYProgress}>{inSerif(word)}</Word>
              {i === last ? fullStop : " "}
            </span>
          ))
        )}
      </p>
    </div>
  );

  return (
    <div ref={track} className={reduced ? undefined : "relative h-[200dvh]"}>
      <div ref={frame} className={reduced ? undefined : "sticky top-0 h-dvh overflow-hidden"}>
        <div ref={layer} className={reduced ? undefined : "absolute inset-0 z-10"}>
          {!reduced && (
            <div
              ref={disc}
              aria-hidden="true"
              className="absolute rounded-full bg-no-repeat bg-[url(/hero-photo.webp)] opacity-0 [--page:#FAFDF6] dark:[--page:black] [--dot:#27272a] dark:[--dot:#f4f4f5]"
            />
          )}
          {children}
        </div>
        <div className={reduced ? "py-32 md:py-48" : "absolute inset-0 flex items-center"}>{line}</div>
      </div>
    </div>
  );
}
