"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PerspectiveTile = { title: string; imageSrc: string; imageAlt?: string };

export type PerspectiveTilesProps = {
  items: PerspectiveTile[];
  sectionTitle?: string;
  subtitle?: string;
  credit?: string;
  moveDuration?: number;
  pauseDuration?: number;
  tilt?: number;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("perspective-tiles", "M0,0 C0.625,0.05 0,1 1,1");

const PerspectiveTiles = ({
  items,
  sectionTitle = "Palace Venue Showcase",
  subtitle = "Where Grand Celebrations Become Beautiful Memories.",
  credit = "Shamim Palace Banquet, 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023",
  moveDuration = 2.5,
  pauseDuration = 1.2,
  tilt = 7,
  ariaLabel = "Palace Gallery Showcase",
  className,
}: PerspectiveTilesProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(step: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = items.length;

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    const tiles = tileRefs.current.slice(0, total).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !ring || tiles.length < 3) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { progress: 0 };
    let radius = 0;
    let target = 0;
    let move: gsap.core.Tween | null = null;
    let wait: gsap.core.Tween | null = null;

    const render = () => {
      tiles.forEach((tile, i) => {
        const angle = ((i - state.progress) / tiles.length) * Math.PI * 2;
        const depth = (Math.cos(angle) + 1) / 2;
        tile.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${(Math.cos(angle) * radius).toFixed(2)}px) rotateY(${((angle * 180) / Math.PI).toFixed(3)}deg)`;
        tile.style.zIndex = String(Math.round(depth * 1000));
        tile.style.setProperty("--shade", (0.55 * (1 - depth)).toFixed(3));
      });
      setActive(((Math.round(state.progress) % tiles.length) + tiles.length) % tiles.length);
    };

    const turn = (step: number, duration: number, ease: gsap.EaseFunction | string) => {
      move?.kill();
      wait?.kill();
      target += step;
      move = gsap.to(state, {
        progress: target,
        duration: reduce ? 0 : duration,
        ease,
        onUpdate: render,
        onComplete: () => {
          if (!reduce) wait = gsap.delayedCall(pauseDuration, next);
        },
      });
    };
    const next = () => turn(1, moveDuration, EASE);
    goRef.current = (step) => turn(step, 1.1, "power3.out");

    const resize = new ResizeObserver(() => {
      const width = tiles[0].offsetWidth;
      radius = (width * 1.45) / (2 * Math.tan(Math.PI / tiles.length));
      gsap.set(ring, { transformPerspective: radius * 3, z: -radius, transformOrigin: `50% ${width * 0.375}px` });
      render();
    });
    resize.observe(stage);

    const view = new IntersectionObserver(([entry]) => {
      move?.kill();
      wait?.kill();
      target = Math.round(state.progress);
      if (entry.isIntersecting && !reduce) wait = gsap.delayedCall(pauseDuration, next);
    });
    view.observe(stage);

    const canTilt = !reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const tiltX = gsap.quickTo(ring, "rotationX", { duration: 0.6, ease: "power3.out" });
    const tiltY = gsap.quickTo(ring, "rotationY", { duration: 0.6, ease: "power3.out" });
    const onMove = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      tiltX(-((event.clientY - box.top) / box.height - 0.5) * tilt * 0.6);
      tiltY(((event.clientX - box.left) / box.width - 0.5) * tilt * 2);
    };
    const onLeave = () => {
      tiltX(0);
      tiltY(0);
    };
    if (canTilt) {
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
    }

    return () => {
      move?.kill();
      wait?.kill();
      resize.disconnect();
      view.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(ring);
    };
  }, [total, moveDuration, pauseDuration, tilt]);

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none bg-deep text-deep-foreground py-20 border-t border-b border-accent/20">
      <section ref={stageRef} data-demo-stage aria-label={ariaLabel} className={cn("flex w-full flex-col items-center justify-center gap-10 overflow-clip py-4", className)}>
        {/* Gallery Section Header */}
        <div className="text-center max-w-3xl mx-auto px-4 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
            {sectionTitle}
          </span>
          <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-script)] italic text-balance leading-[1.1] text-accent">
            "{subtitle}"
          </h2>
          <p className="text-xs md:text-sm text-deep-foreground/70 uppercase tracking-widest font-mono">
            {credit}
          </p>
        </div>

        {/* 3D Photo Ring */}
        <div ref={ringRef} className="grid place-items-center [transform-style:preserve-3d] my-6">
          {items.map((item, i) => (
            <div
              key={i}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              aria-hidden={i !== active}
              className="group flex w-[min(80vw,24rem)] md:w-[min(40vw,28rem)] flex-col gap-4 will-change-transform [grid-area:1/1]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-accent/30 bg-black/40 shadow-2xl backdrop-blur-xs">
                <img src={item.imageSrc} alt={item.imageAlt ?? item.title} draggable={false} decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden="true" className="absolute inset-0 bg-black opacity-[var(--shade,0)]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
              </div>
              <h3 data-effect-copy className="text-center text-xl md:text-2xl font-[family-name:var(--font-heading)] font-normal text-deep-foreground leading-snug opacity-0 transition-opacity duration-500 group-aria-[hidden=false]:opacity-100">
                {item.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Navigation Arrow Controls */}
        <div className="relative z-10 flex items-center gap-4">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => goRef.current(-1)}
            className="group/ctrl cursor-pointer rounded-full p-1"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent transition-all duration-300 hover:bg-accent hover:text-black hover:scale-110 shadow-lg">
              <svg viewBox="0 0 18 18" fill="none" aria-hidden className="w-5 h-5 -scale-x-100">
                <path d="M2 9h13M10 4l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>

          <span className="text-xs uppercase tracking-widest text-accent font-semibold px-2">
            {active + 1} / {total}
          </span>

          <button
            type="button"
            aria-label="Next photo"
            onClick={() => goRef.current(1)}
            className="group/ctrl cursor-pointer rounded-full p-1"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent transition-all duration-300 hover:bg-accent hover:text-black hover:scale-110 shadow-lg">
              <svg viewBox="0 0 18 18" fill="none" aria-hidden className="w-5 h-5">
                <path d="M2 9h13M10 4l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};

export default PerspectiveTiles;
