"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import NumberFlow from "@/components/vendor/NumberFlow";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PhotoCountLoaderProps = {
  images: string[];
  label?: string;
  onComplete?: () => void;
  className?: string;
};

const EASE = CustomEase.create("photo-count", "0.76, 0, 0.24, 1");
const COUNT_EASE = CustomEase.create("photo-count-number", "0.33, 0, 0.2, 1");
const MAX_WAIT = 2500;

const load = (src: string) => {
  const image = new Image();
  image.src = src;
  return image.decode().catch(() => undefined);
};

const PhotoCountLoader = ({ images, label, onComplete, className }: PhotoCountLoaderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onComplete);
  useEffect(() => {
    doneRef.current = onComplete;
  });

  useGSAP(
    () => {
      const root = ref.current;
      const square = root?.querySelector<HTMLElement>("[data-square]");
      const finish = () => {
        setDone(true);
        doneRef.current?.();
      };
      if (!root || !square || images.length === 0) {
        finish();
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }

      let cancelled = false;
      let frame = 0;
      const photos = Array.from(square.children) as HTMLElement[];
      const show = (next: number) => {
        frame = next;
        photos.forEach((photo, i) => {
          photo.style.opacity = i === next ? "1" : "0";
        });
      };
      const loaded = images.map(load);
      const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, MAX_WAIT));
      const ready = Promise.race([Promise.all(loaded), timeout]);
      const half = () => square.offsetWidth / 2;
      const far = () => square.offsetWidth * 4;
      const progress = { value: 0 };

      gsap.set(square, { clipPath: "inset(50%)" });
      gsap.set("[data-bar]", { scaleX: 0 });

      const flip = gsap.to(
        {},
        {
          duration: 0.2,
          repeat: -1,
          paused: true,
          onRepeat: () => show((frame + 1) % photos.length),
        },
      );
      const exit = { duration: 1.3, ease: EASE, immediateRender: false };
      const tl = gsap
        .timeline({ paused: true, onComplete: finish })
        .to(square, { clipPath: "inset(0%)", duration: 1, ease: EASE }, 0)
        .to("[data-bar]", { scaleX: 1, duration: 1.8, ease: COUNT_EASE }, 0)
        .to(
          progress,
          {
            value: 100,
            duration: 1.8,
            ease: COUNT_EASE,
            onUpdate: () => setCount(Math.round(progress.value)),
          },
          0,
        )
        .addPause(1.8, () => {
          ready.then(() => {
            if (cancelled) return;
            flip.pause();
            show(photos.length - 1);
            tl.play();
          });
        })
        .addLabel("exit", 1.81)
        .fromTo("[data-panel=top]", { y: () => -half() }, { y: () => -far(), ...exit }, "exit")
        .fromTo("[data-panel=bottom]", { y: half }, { y: far, ...exit }, "exit")
        .fromTo("[data-panel=left]", { x: () => -half() }, { x: () => -far(), ...exit }, "exit")
        .fromTo("[data-panel=right]", { x: half }, { x: far, ...exit }, "exit")
        .to("[data-counter]", { autoAlpha: 0, duration: 0.5, ease: "power2.in" }, "exit")
        .to(square, { opacity: 0, duration: 0.5, ease: "power2.out" }, "exit");

      Promise.race([loaded[0], timeout]).then(() => {
        if (cancelled) return;
        flip.play();
        tl.play();
      });

      return () => {
        cancelled = true;
        flip.kill();
        tl.kill();
      };
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className={cn(
        "fixed inset-0 z-[100] overflow-clip [--size:62vw] sm:[--size:42vw] md:[--size:min(26vw,42svh)]",
        className,
      )}
    >
      <div data-panel="top" aria-hidden="true" className="absolute inset-x-0 top-0 h-[calc(50%+1px)] bg-deep will-change-transform" />
      <div data-panel="bottom" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[calc(50%+1px)] bg-deep will-change-transform" />
      <div data-panel="left" aria-hidden="true" className="absolute inset-y-0 left-0 w-[calc(50%+1px)] bg-deep will-change-transform" />
      <div data-panel="right" aria-hidden="true" className="absolute inset-y-0 right-0 w-[calc(50%+1px)] bg-deep will-change-transform" />

      <div data-counter aria-hidden="true" className="pointer-events-none absolute inset-0 text-deep-foreground">
        <div data-bar className="absolute inset-x-0 top-0 h-1 origin-left bg-accent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-5 sm:px-6 sm:pb-6 md:px-8 md:pb-7">
          {label ? (
            <p className="min-w-0 max-w-[14rem] font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] leading-snug text-accent break-words">
              {label}
            </p>
          ) : (
            <span />
          )}
          <NumberFlow
            value={count}
            format={{ minimumIntegerDigits: 2 }}
            spinTiming={{ duration: 100 }}
            className="shrink-0 font-[family-name:var(--font-heading)] text-6xl font-normal leading-none tracking-tight text-accent tabular-nums sm:text-7xl md:text-8xl"
          />
        </div>
      </div>

      <div
        data-square
        aria-hidden="true"
        className="absolute left-[calc(50%-var(--size)/2)] top-[calc(50%-var(--size)/2)] size-(--size) overflow-hidden border border-accent/40 bg-deep shadow-md"
      >
        {images.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-0 first:opacity-100"
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/35 via-transparent to-deep/15" />
      </div>
    </div>
  );
};

export default PhotoCountLoader;
