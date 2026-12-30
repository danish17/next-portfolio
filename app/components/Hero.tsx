"use client";
import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { GithubLogo, LinkedinLogo, InstagramLogo, PenNib, EnvelopeSimple } from "./Icons";

const MARQUEE_SEGMENTS = 6;

const socials = [
  { href: "https://github.com/danish17", label: "GitHub", Icon: GithubLogo },
  { href: "https://linkedin.com/in/danishshakeel", label: "LinkedIn", Icon: LinkedinLogo },
  { href: "https://instagram.com/iamdanish17", label: "Instagram", Icon: InstagramLogo },
  { href: "https://danishshakeel.me", label: "Blog", Icon: PenNib },
  { href: "mailto:hi@danishshakeel.me", label: "Email", Icon: EnvelopeSimple },
];

function MarqueeSegment() {
  return (
    <>
      <span className="shrink-0">Danish Shakeel</span>
      <span className="shrink-0 px-[0.15em]">·</span>
      <span className="shrink-0 font-(family-name:--font-cormorant-sc)">Danish Shakeel</span>
      <span className="shrink-0 px-[0.15em]">·</span>
    </>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 1, delay, ease: [0.25, 0.1, 0.25, 1] as const },
        };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children);
    const segCount = 4; // 4 spans per segment
    if (children.length < segCount) return;
    const segmentEls = children.slice(0, segCount) as HTMLElement[];

    let pos = 0;
    const speed = 1;
    let raf: number;

    const animate = () => {
      pos -= speed;
      const segW = segmentEls.reduce((w, el) => w + el.offsetWidth, 0);
      if (pos <= -segW) pos += segW;
      track.style.transform = `translate3d(${pos}px, 0, 0)`;
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] overflow-x-hidden bg-(--hero-bg,#FAFDF6) dark:bg-(--hero-bg,black) pt-16"
    >
      {/* Full-bleed background photo */}
      <Image
        src="/hero-photo.webp"
        alt=""
        fill
        loading="eager"
        className="max-[2040px]:object-cover object-contain"
        style={{ objectPosition: "center 30%", zIndex: 1, opacity: "var(--hero-photo, 1)" }}
      />

      {/* Overlay — heavy light wash in light mode, dark tint in dark mode */}
      <div
        className="absolute inset-0 bg-[#FAFDF6]/45 dark:bg-black/35"
        style={{ zIndex: 2, opacity: "var(--hero-text, 1)" }}
      />

      {/*
        Marquee — must be a plain div, NOT a motion.div.
        Motion's opacity animation creates an isolated stacking context
        that breaks mix-blend-mode. Static div = blend mode works correctly.
      */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "60%",
          left: 0,
          transform: "translateY(-50%)",
          width: "100%",
          zIndex: 4,
          mixBlendMode: "difference",
          opacity: "var(--hero-text, 1)",
        }}
      >
        <div
          ref={trackRef}
          className="flex items-center whitespace-nowrap will-change-transform pointer-events-none [--name-color:#cacdc6] dark:[--name-color:white]"
          style={{
            fontSize: "clamp(80px, 18vw, 260px)",
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: "-0.06em",
            color: "var(--name-color)",
            userSelect: "none",
            WebkitUserSelect: "none",
            paddingBlock: "0.15em",
          }}
        >
          {Array.from({ length: MARQUEE_SEGMENTS }, (_, i) => (
            <MarqueeSegment key={i} />
          ))}
        </div>

      </div>

      {/* Hidden h1 for screen readers */}
      <h1 className="sr-only">
        Danish Shakeel - Co-Founder &amp; CTO at seatbase.io, Co-Founder at getalesia.com, Engineer and Educator
      </h1>

      {/* Bottom text — stacked on mobile, split on desktop */}
      <motion.div
        {...fade(0.5)}
        className="absolute z-10 inset-x-0 bottom-5 md:bottom-8 px-5 md:px-6 flex flex-col md:flex-row md:justify-between md:items-end gap-4 md:gap-0"
      >
        <div className="flex items-center gap-5 text-[#303030] dark:text-white opacity-(--hero-text,1)">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="hover:opacity-60 transition-opacity"
            >
              <Icon size={28} weight="light" />
            </a>
          ))}
        </div>

        <div className="md:text-right opacity-(--hero-text,1)">
          <div
            className="text-[#303030] dark:text-white"
            style={{
              fontSize: "clamp(22px, 3.5vw, 42px)",
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            Entrepreneur & Engineer
          </div>
          <div
            className="text-[#303030] dark:text-white"
            style={{
              fontSize: "clamp(22px, 3.5vw, 42px)",
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            Co-Founder{" "}
            <a
              href="https://seatbase.io"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity inline-flex items-baseline gap-1"
            >
              @seatbase.io
              <Image
                src="/seatbase-logo.svg"
                alt="Seatbase logo"
                width={12}
                height={12}
                className="h-[0.6em] w-auto align-middle dark:invert"
              />
            </a>
            {" / "}
            <a
              href="https://getalesia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity inline-flex items-baseline gap-1"
            >
              @getalesia.com
              <Image
                src="/alesia-logo.svg"
                alt="Alesia logo"
                width={12}
                height={12}
                className="h-[0.6em] w-auto align-middle dark:invert"
              />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
