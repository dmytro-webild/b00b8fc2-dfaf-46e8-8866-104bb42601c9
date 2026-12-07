"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type DroppingCardsImage = string | { imageSrc: string; imageAlt?: string };

interface DroppingCardsLoaderProps {
  images?: DroppingCardsImage[];
  onComplete?: () => void;
  className?: string;
}

const scaleDecrease = 0.1;
const yOffset = -7.5;
const totalFallStagger = 0.75;
const rotationPattern = [-10, 10, -15, 10, 20];
const xPattern = [-5, 7.5, 10, 5, -10];

const DroppingCardsLoader = ({ images = [], onComplete, className }: DroppingCardsLoaderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onComplete);
  useEffect(() => {
    doneRef.current = onComplete;
  });
  const list = images.map((image) => (typeof image === "string" ? { imageSrc: image } : image));

  useGSAP(
    () => {
      const container = ref.current;
      if (!container) return;
      const finish = () => {
        setDone(true);
        doneRef.current?.();
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      const ease = CustomEase.create("osmo-drop", "M0,0 C0.625,0.05 0,1 1,1");
      const deck = container.querySelector("[data-deck]");
      const cards = gsap.utils.toArray<HTMLElement>(container.querySelectorAll("[data-card]"));
      const curtain = container.querySelector("[data-curtain]");
      const pose = (key: "scale" | "yPercent", total: number) => (i: number) => {
        const r = total - 1 - i;
        return key === "scale" ? 1 - r * scaleDecrease : r * yOffset;
      };
      const fallY = (card: HTMLElement) => container.getBoundingClientRect().bottom - card.getBoundingClientRect().top + card.offsetHeight;

      const tl = gsap.timeline({ onComplete: finish });
      tl.fromTo(deck, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.4);
      tl.fromTo(
        cards,
        { rotate: 0.001, scale: 0.5, yPercent: 0 },
        { rotate: 0.001, scale: pose("scale", cards.length), yPercent: pose("yPercent", cards.length), stagger: -0.05, duration: 1.4, ease: "elastic.out(1,0.75)" },
        "<",
      );
      const fallStagger = totalFallStagger / Math.max(cards.length - 1, 1);
      const fallStart = tl.duration() - 0.2;
      cards
        .slice()
        .reverse()
        .forEach((card, fi) => {
          const remaining = cards.slice(0, cards.indexOf(card));
          const t = fallStart + fi * fallStagger;
          if (remaining.length) {
            tl.to(remaining, { scale: pose("scale", remaining.length), yPercent: pose("yPercent", remaining.length), duration: 0.9, ease: "sine.inOut" }, t);
          }
          tl.to(card, { y: () => fallY(card), xPercent: xPattern[fi % xPattern.length], rotate: rotationPattern[fi % rotationPattern.length], duration: 0.8, ease: "power3.in" }, t);
        });
      tl.to(curtain, { rotate: 0.001, yPercent: 100, duration: 1.4, ease }, "-=0.5");
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div ref={ref} role="status" aria-label="Loading Shamim Palace Banquet" className={cn("fixed inset-0 z-[100] flex items-center justify-center overflow-clip pointer-events-none", className)}>
      <div data-curtain className="absolute inset-0 bg-[#1a120c] flex items-center justify-center pointer-events-auto">
        <div className="absolute top-12 text-center space-y-2 px-4 z-10">
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Welcome to</span>
          <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-heading)] text-deep-foreground tracking-wide">
            SHAMIM PALACE BANQUET
          </h2>
        </div>
      </div>
      <div data-deck className="relative flex items-center justify-center opacity-0 z-20 pointer-events-auto">
        {list.map((image, i) => (
          <div key={i} data-card className="absolute aspect-[3/4] w-[min(50vw,18rem)] overflow-hidden rounded-2xl border-2 border-accent/40 bg-card shadow-2xl will-change-transform">
            <img src={image.imageSrc} alt={image.imageAlt ?? "Shamim Palace Banquet photo"} draggable={false} className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DroppingCardsLoader;
