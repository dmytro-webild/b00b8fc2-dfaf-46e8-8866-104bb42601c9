"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Media from "@/components/kit/Media";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(Draggable, InertiaPlugin, CustomEase, ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EASE = CustomEase.create("arc-carousel", "0.25, 0.1, 0, 1");
const DURATION = 1;

export type CardWheelSliderItem = {
  title: string;
  description?: string;
  imageAlt?: string;
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

export type CardWheelControls = {
  prev: () => void;
  next: () => void;
  goTo: (index: number) => void;
  active: number;
  count: number;
};

export interface CardWheelSliderProps {
  items?: CardWheelSliderItem[];
  className?: string;
  renderItem?: (index: number) => ReactNode;
  renderControls?: (controls: CardWheelControls) => ReactNode;
  introStagger?: number;
  introStart?: string;
  controlsDelay?: number;
  carouselLabel?: string;
  slidesLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  showDescription?: boolean;
  centerText?: boolean;
  maskControls?: boolean;
}

const DEFAULT_ITEMS: CardWheelSliderItem[] = [
  { title: "Design that ships", description: "Built for the long run.", imageSrc: "https://images.pexels.com/photos/39219673/pexels-photo-39219673.jpeg?auto=compress&cs=tinysrgb&w=1200&_wi=1" },
  { title: "Clear systems", description: "Every detail has a reason.", imageSrc: "https://images.pexels.com/photos/8436617/pexels-photo-8436617.jpeg?auto=compress&cs=tinysrgb&w=1200&_wi=1" },
  { title: "Fast delivery", description: "From brief to launch.", imageSrc: "https://images.pexels.com/photos/10499488/pexels-photo-10499488.jpeg?auto=compress&cs=tinysrgb&w=1200&_wi=2" },
  { title: "Honest craft", description: "Made by hand, checked twice.", imageSrc: "https://images.pexels.com/photos/20768597/pexels-photo-20768597.jpeg?auto=compress&cs=tinysrgb&w=1200&_wi=1" },
];

const mod = (value: number, total: number) => ((value % total) + total) % total;

const nearestDelta = (index: number, real: number, total: number) => index - (real - Math.round((real - index) / total) * total);

const CardWheelSlider = ({
  items = DEFAULT_ITEMS,
  className = "",
  renderItem,
  renderControls,
  introStagger = 0.08,
  introStart = "top 80%",
  controlsDelay = 0.9,
  carouselLabel = "Carousel",
  slidesLabel = "Slides",
  previousLabel = "Previous slide",
  nextLabel = "Next slide",
  showDescription = true,
  centerText = false,
  maskControls = false,
}: CardWheelSliderProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const containerRef = useRef<HTMLDivElement>(null);
  usePreloadImages(containerRef, "150%");
  const trackRef = useRef<HTMLDivElement>(null);
  const proxyRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const introPlayed = useRef(false);
  const indexRef = useRef(0);
  const goRef = useRef<(target: "prev" | "next" | number) => void>(() => {});
  const [navAction, setNavAction] = useState<{ target: "prev" | "next" | number; seq: number } | null>(null);
  const requestGo = useCallback(
    (target: "prev" | "next" | number) => setNavAction((prev) => ({ target, seq: (prev?.seq ?? 0) + 1 })),
    []
  );
  const handlePrev = useCallback(() => requestGo("prev"), [requestGo]);
  const handleNext = useCallback(() => requestGo("next"), [requestGo]);
  const handleGoTo = useCallback((index: number) => requestGo(index), [requestGo]);
  const [active, setActive] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [layout, setLayout] = useState({ width: 0, step: 18 });

  useEffect(() => {
    if (!navAction) return;
    goRef.current(navAction.target);
  }, [navAction]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    let timer: ReturnType<typeof setTimeout>;
    const update = () =>
      setLayout((prev) => (prev.width === window.innerWidth ? prev : { width: window.innerWidth, step: query.matches ? 12 : 18 }));
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(update, 200);
    };
    update();
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const count = items.length;
  const total = Math.ceil(Math.floor(360 / layout.step) / Math.max(count, 1)) * Math.max(count, 1);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    const proxy = proxyRef.current;
    const controls = controlsRef.current;
    if (!container || !track || !proxy || !controls || !layout.width || !count) return;

    const ctx = gsap.context(() => {
      const step = layout.step;
      const cards = Array.from(track.children) as HTMLElement[];
      const itemWidth = cards[0].offsetWidth;
      const itemHeight = cards[0].offsetHeight;
      const originY = parseFloat(getComputedStyle(cards[0]).transformOrigin.split(" ")[1]) || itemHeight * 3.75;
      const reach = Math.max(1, originY - itemHeight / 2);
      const fit = (2 * Math.asin(Math.min(1, (itemWidth * 1.08) / (2 * reach))) * 180) / Math.PI;
      if (fit > step + 0.01) {
        setLayout((prev) => (prev.step >= fit ? prev : { ...prev, step: Math.ceil(fit * 10) / 10 }));
        return;
      }
      const proxyRadius = Math.max(0, originY - itemHeight / 2) + Math.max(itemWidth, itemHeight) * 0.525;
      const containerRect = container.getBoundingClientRect();
      const trackRect = track.getBoundingClientRect();

      gsap.set(proxy, {
        width: proxyRadius * 2,
        height: proxyRadius * 2,
        left: trackRect.left + trackRect.width / 2 - containerRect.left,
        top: trackRect.top - containerRect.top + originY - proxyRadius,
        xPercent: -50,
        rotation: -indexRef.current * step,
      });

      const setters = cards.map((card) => gsap.quickSetter(card, "rotation", "deg"));
      const getIndex = () => -(gsap.getProperty(proxy, "rotation") as number) / step;
      const spread = { value: introPlayed.current ? 1 : 0 };

      let settled = indexRef.current;
      setActive(mod(settled, count));

      const commit = (index: number) => {
        if (index === settled) return;
        settled = index;
        indexRef.current = index;
        setActive(mod(index, count));
      };

      const render = () => {
        const real = getIndex();
        setters.forEach((set, index) => set(nearestDelta(index, real, total) * step * spread.value));
      };

      const onDrag = () => {
        render();
        const real = getIndex();
        if (Math.abs(real - settled) > 0.6) commit(Math.round(real));
      };

      const tweenTo = (index: number) => {
        commit(index);
        gsap.to(proxy, { rotation: -index * step, duration: DURATION, ease: EASE, onUpdate: render, overwrite: true });
      };

      goRef.current = (target) => {
        if (spread.value < 1 || draggable.isPressed) return;
        if (target === "prev" || target === "next") {
          tweenTo(settled + (target === "next" ? 1 : -1));
          return;
        }
        const delta = mod(target - settled, count);
        tweenTo(settled + (delta > count / 2 ? delta - count : delta));
      };

      const [draggable] = Draggable.create(proxy, {
        type: "rotation",
        trigger: [proxy, ...cards],
        inertia: true,
        throwResistance: 2000,
        dragResistance: 0.05,
        maxDuration: 1,
        minDuration: 0.5,
        edgeResistance: 0.75,
        overshootTolerance: 0,
        snap: (value: number) => Math.round(value / step) * step,
        onDrag,
        onThrowUpdate: () => {
          render();
          commit(Math.round(-draggable.endRotation / step));
        },
        onThrowComplete: () => {
          render();
          commit(Math.round(getIndex()));
        },
        onPress: () => setIsDragging(true),
        onRelease: () => {
          setIsDragging(false);
          if (!draggable.isThrowing) tweenTo(settled);
        },
      });

      render();

      if (!introPlayed.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const panels = cards.map((card) => card.firstElementChild);
        draggable.disable();
        gsap.set(cards, { autoAlpha: 0 });
        gsap.set(panels, { scale: 0.85 });
        gsap.set(controls, { autoAlpha: 0, y: 20 });
        gsap
          .timeline({
            scrollTrigger: { trigger: container, start: introStart, toggleActions: "play none none none" },
            defaults: { ease: "expo.out" },
            onComplete: () => {
              introPlayed.current = true;
              draggable.enable();
            },
          })
          .to(spread, { value: 1, duration: 1.6, ease: "expo.inOut", onUpdate: render })
          .to(cards, { autoAlpha: 1, duration: 0.6, stagger: (index) => Math.abs(nearestDelta(index, 0, total)) * introStagger }, 0)
          .to(panels, { scale: 1, duration: 1.2, stagger: (index) => Math.abs(nearestDelta(index, 0, total)) * introStagger }, 0)
          .to(controls, { autoAlpha: 1, y: 0, duration: 0.8 }, controlsDelay);
      } else {
        spread.value = 1;
        introPlayed.current = true;
        render();
      }

      return () => draggable.kill();
    }, container);

    return () => {
      gsap.killTweensOf(proxy);
      ctx.revert();
    };
  }, [layout, total, count, introStagger, introStart, controlsDelay]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  const controlsNode = (
    <div ref={controlsRef} className="relative flex items-center justify-center gap-4 pt-2">
      {renderControls ? (
        renderControls({ prev: handlePrev, next: handleNext, goTo: handleGoTo, active, count })
      ) : (
        <>
          <button
            type="button"
            aria-label={previousLabel}
            onClick={handlePrev}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-secondary/50 bg-card text-foreground shadow-sm transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ArrowLeft className="size-4" strokeWidth={1.5} />
          </button>
          <div className="flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 shadow-sm">
            {items.map((item, index) => (
              <button
                key={`${item.title}-${index}`}
                type="button"
                aria-label={`Go to slide ${index + 1}: ${item.title}`}
                aria-current={index === active}
                onClick={() => handleGoTo(index)}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all duration-300",
                  index === active ? "w-5 bg-secondary" : "w-2 bg-foreground/20 hover:bg-foreground/40"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={nextLabel}
            onClick={handleNext}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-secondary/50 bg-card text-foreground shadow-sm transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
        </>
      )}
    </div>
  );

  const wheel = (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={carouselLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative flex w-full flex-col items-center gap-8 overflow-hidden pt-10 pb-12 md:pt-16 md:pb-24 antialiased focus:outline-none [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] md:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent),linear-gradient(to_bottom,black_85%,transparent)] [mask-composite:intersect]",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={proxyRef} className="pointer-events-auto absolute rounded-full opacity-0" />
      </div>
      <div ref={trackRef} role="group" aria-label={slidesLabel} className="relative flex max-w-full touch-pan-y select-none items-center justify-center">
        {Array.from({ length: total }, (_, index) => {
          const itemIndex = index % count;
          const item = items[itemIndex];
          return (
            <div
              key={`${item.title}-${index}`}
              aria-hidden={index >= count}
              className={cn(
                "flex-none origin-[50%_475%] md:origin-[50%_375%] will-change-transform",
                index === 0 ? "relative" : "absolute"
              )}
            >
              {renderItem ? (
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">{renderItem(itemIndex)}</div>
              ) : (
                <div className="flex w-60 flex-col gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-sm md:w-80 md:gap-4 md:p-4">
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border/60 bg-background">
                    {item.videoSrc ? (
                      <video src={item.videoSrc} className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline />
                    ) : (
                      <Media
                        src={item.imageSrc}
                        alt={index < count ? (item.imageAlt ?? item.title) : ""}
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div
                    className={cn(
                      "flex min-h-[4.5rem] flex-col justify-center gap-1 px-2 pb-1 md:min-h-[5.25rem]",
                      centerText && "items-center text-center"
                    )}
                  >
                    <h3 className="font-[family-name:var(--font-heading)] text-xl font-normal leading-[1.08] text-foreground md:text-2xl">
                      {item.title}
                    </h3>
                    {showDescription && item.description && (
                      <p className="text-xs leading-snug text-balance text-muted-foreground md:text-sm">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {maskControls && controlsNode}
    </div>
  );

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      {maskControls ? (
        wheel
      ) : (
        <div className="relative flex w-full flex-col items-center">
          {wheel}
          {controlsNode}
        </div>
      )}
    </div>
  );
};

export default CardWheelSlider;
