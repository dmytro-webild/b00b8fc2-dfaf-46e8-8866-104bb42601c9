"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type DepthTile = {
  imageSrc: string;
  imageAlt?: string;
  label?: string;
  subtitle?: string;
};

export type DepthTilesLoopProps = {
  items: DepthTile[];
  spread?: number;
  backScale?: number;
  stepDuration?: number;
  autoplay?: number;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("depth-tiles", "M0,0 C0.6,0 0,1 1,1");

const DepthTilesLoop = ({
  items,
  spread = 0.65,
  backScale = 0.5,
  stepDuration = 1.5,
  autoplay = 0,
  prevLabel = "Prev",
  nextLabel = "Next",
  ariaLabel = "Gallery",
  className,
}: DepthTilesLoopProps) => {
  const listRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = items.length;

  useEffect(() => {
    const list = listRef.current;
    const els = tileRefs.current.slice(0, total).filter((el): el is HTMLDivElement => !!el);
    if (!list || !els.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { progress: 0 };
    let width = els[0].offsetWidth;
    let target = 0;
    let visible = false;
    let tween: gsap.core.Tween | null = null;
    let timer: gsap.core.Tween | null = null;

    const render = () => {
      els.forEach((el, i) => {
        let relative = (((i - state.progress) % total) + total) % total;
        if (relative > total / 2) relative -= total;
        const offset = Math.max(-2, Math.min(2, relative));
        const angle = (offset / 2) * Math.PI;
        const depth = (Math.cos(angle) + 1) / 2;
        const x = Math.abs(offset) >= 2 ? 0 : Math.sin(angle) * width * spread;
        el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) rotateY(${(-Math.sin(angle) * 5).toFixed(3)}deg) scale(${(backScale + (1 - backScale) * depth).toFixed(4)})`;
        el.style.zIndex = String(1 + Math.round(depth * 999));
        el.dataset.active = Math.abs(relative) < 0.5 ? "true" : "false";
      });
    };

    const schedule = () => {
      timer?.kill();
      timer = autoplay > 0 && visible && !reduce && total > 1 ? gsap.delayedCall(autoplay, () => step(target + 1)) : null;
    };
    const step = (to: number) => {
      target = to;
      setActive(((to % total) + total) % total);
      timer?.kill();
      tween?.kill();
      tween = gsap.to(state, { progress: to, duration: reduce ? 0 : stepDuration, ease: EASE, onUpdate: render, onComplete: schedule });
    };
    goRef.current = (delta) => step(target + delta);
    goToRef.current = (index) => {
      let delta = (((index - target) % total) + total) % total;
      if (delta > total / 2) delta -= total;
      if (delta) step(target + delta);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        timer?.kill();
        tween?.pause();
      } else if (tween && tween.progress() < 1) tween.resume();
      else schedule();
    });
    const resize = new ResizeObserver(() => {
      width = els[0].offsetWidth;
      render();
    });

    render();
    observer.observe(list);
    resize.observe(els[0]);

    return () => {
      timer?.kill();
      tween?.kill();
      observer.disconnect();
      resize.disconnect();
      goRef.current = () => {};
      goToRef.current = () => {};
    };
  }, [total, spread, backScale, stepDuration, autoplay]);

  return (
    <div className={cn("relative isolate flex w-full flex-col items-center gap-8 md:gap-10", className)}>
      <div ref={listRef} data-demo-stage role="list" aria-label={ariaLabel} className="grid w-full place-items-center [perspective:75em]">
        {items.map((item, i) => (
          <div
            key={`${item.imageSrc}-${i}`}
            role="listitem"
            ref={(el) => {
              tileRefs.current[i] = el;
            }}
            data-active="false"
            onClick={() => {
              if (i !== active) goToRef.current(i);
            }}
            className={cn(
              "group/tile relative aspect-square w-[var(--tile-w,clamp(14rem,56vw,18rem))] sm:w-[var(--tile-w,clamp(17rem,38vw,24rem))] lg:w-[var(--tile-w,clamp(20rem,28vw,29rem))] will-change-transform [grid-area:1/1] [transform-style:preserve-3d]",
              i !== active && "cursor-pointer",
            )}
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border bg-card shadow-md transition-transform duration-500 ease-[cubic-bezier(0.625,0.05,0,1)] group-hover/tile:scale-95 group-data-[active=true]/tile:border-accent/60">
              <Media
                src={item.imageSrc}
                alt={item.imageAlt ?? ""}
                draggable={false}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {(item.label || item.subtitle) && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 via-deep/45 to-transparent p-4 pt-16 text-left text-deep-foreground sm:p-5 sm:pt-20">
                  {item.subtitle && (
                    <span className="mb-1 block font-sans text-[10px] font-semibold uppercase tracking-[var(--label-tracking)] text-accent sm:text-[length:var(--text-label)]">
                      {item.subtitle}
                    </span>
                  )}
                  {item.label && (
                    <p className="font-[family-name:var(--font-heading)] text-lg leading-tight text-deep-foreground sm:text-xl md:text-2xl">
                      {item.label}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {total > 1 && (
        <div className="relative z-[1001] flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={() => goRef.current(-1)}
            aria-label={prevLabel}
            className="btn-secondary"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="btn-label">{prevLabel}</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground tabular-nums">
              {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <div className="hidden items-center gap-1.5 sm:flex">
              {items.map((item, i) => (
                <button
                  key={`${item.imageSrc}-dot-${i}`}
                  type="button"
                  aria-label={item.label ?? `Slide ${i + 1}`}
                  aria-current={i === active ? true : undefined}
                  onClick={() => goToRef.current(i)}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all duration-300",
                    i === active ? "w-6 bg-accent" : "w-2 bg-foreground/25 hover:bg-foreground/50",
                  )}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => goRef.current(1)}
            aria-label={nextLabel}
            className="btn-primary"
          >
            <span className="btn-label">{nextLabel}</span>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default DepthTilesLoop;
