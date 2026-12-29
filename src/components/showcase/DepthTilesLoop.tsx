"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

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
  autoplay = 3.5,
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
  const activeItem = items[active];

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
    <div className={cn("flex w-full flex-col items-center gap-8 md:gap-10", className)}>
      <div
        ref={listRef}
        role="list"
        aria-label={ariaLabel}
        className="grid w-full place-items-center py-4 [perspective:75em]"
      >
        {items.map((item, i) => (
          <div
            key={item.imageSrc}
            role="listitem"
            ref={(el) => {
              tileRefs.current[i] = el;
            }}
            data-active="false"
            onClick={() => {
              if (i !== active) goToRef.current(i);
            }}
            className="group/tile relative aspect-square w-[var(--tile-w,clamp(13.5rem,26vw,28rem))] cursor-pointer will-change-transform [grid-area:1/1] [transform-style:preserve-3d]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border bg-card shadow-md transition-transform duration-500 ease-[cubic-bezier(0.625,0.05,0,1)] group-hover/tile:scale-[0.97] group-data-[active=true]/tile:border-secondary/60">
              <img
                src={item.imageSrc}
                alt={item.imageAlt ?? ""}
                draggable={false}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-deep/80 via-deep/30 to-transparent"
              />
              {item.label && (
                <div className="absolute bottom-4 left-4 right-4 flex w-fit max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-accent/30 bg-deep/80 px-3.5 py-2 text-deep-foreground backdrop-blur-sm">
                  <div aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                  <p className="truncate font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] leading-none">
                    {item.label}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {activeItem && (activeItem.label || activeItem.subtitle) && (
        <div className="mx-auto max-w-xl px-4 text-center space-y-1.5">
          {activeItem.label && (
            <h3 className="text-xl md:text-2xl font-[family-name:var(--font-heading)] font-normal text-foreground">
              {activeItem.label}
            </h3>
          )}
          {activeItem.subtitle && (
            <p className="text-sm text-muted-foreground">
              {activeItem.subtitle}
            </p>
          )}
        </div>
      )}

      {total > 1 && (
        <div className="relative z-[1001] flex flex-wrap items-center justify-center gap-4 md:gap-6">
          <button
            type="button"
            onClick={() => goRef.current(-1)}
            className="btn-secondary"
          >
            <span className="btn-label">{prevLabel}</span>
          </button>
          <div className="flex items-center gap-2" aria-label="Gallery slides">
            {items.map((item, i) => (
              <button
                key={item.imageSrc}
                type="button"
                aria-label={item.label ?? `Slide ${i + 1}`}
                aria-current={i === active ? true : undefined}
                onClick={() => goToRef.current(i)}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all duration-300",
                  i === active ? "w-6 bg-secondary" : "w-2 bg-foreground/25 hover:bg-foreground/45",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goRef.current(1)}
            className="btn-primary"
          >
            <span className="btn-label">{nextLabel}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default DepthTilesLoop;
