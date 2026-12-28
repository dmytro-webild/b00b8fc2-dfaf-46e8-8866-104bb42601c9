import CardWheelSlider, { type CardWheelSliderItem } from "@/components/animation/CardWheelSlider";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Sparkles } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CardWheelGalleryItem = {
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt?: string;
};

export type CardWheelGallerySectionProps = {
  sectionTitle?: string;
  subtitle?: string;
  credit?: string;
  badge?: string;
  items?: CardWheelGalleryItem[];
  ariaLabel?: string;
  className?: string;
};

export default function CardWheelGallerySection({
  sectionTitle = "Palace Gallery Showcase",
  subtitle = "Where Grand Celebrations Become Beautiful Memories.",
  credit = "Shamim Palace Banquet, 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023",
  badge = "Palace Venue Gallery",
  items = [],
  ariaLabel = "Palace Gallery Showcase",
  className,
}: CardWheelGallerySectionProps) {
  const sliderItems: CardWheelSliderItem[] = items.map((item) => ({
    title: item.title,
    description: item.subtitle,
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt ?? item.title,
  }));

  return (
    <section
      aria-label={ariaLabel}
      data-scene
      className={cn(
        "relative overflow-x-clip border-y border-border bg-background py-20 text-foreground md:py-[var(--section-space)]",
        className
      )}
    >
      <div className="relative z-10 mx-auto mb-4 w-[var(--container)] space-y-4 text-center md:mb-6">
        {badge && (
          <AppearOnScroll variant="fade">
            <div className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-secondary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{badge}</span>
            </div>
          </AppearOnScroll>
        )}

        <WordByWordReveal
          tag="h2"
          text={sectionTitle}
          variant="slide-up"
          className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[1.1]"
        />

        {subtitle && (
          <AppearOnScroll variant="slide-up" delay={0.1}>
            <p className="mx-auto max-w-2xl font-[family-name:var(--font-script)] text-xl leading-relaxed text-muted-foreground md:text-2xl">
              &ldquo;{subtitle}&rdquo;
            </p>
          </AppearOnScroll>
        )}

        {credit && (
          <AppearOnScroll variant="fade" delay={0.18}>
            <p className="pt-1 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary">
              {credit}
            </p>
          </AppearOnScroll>
        )}
      </div>

      {sliderItems.length > 0 && (
        <CardWheelSlider
          items={sliderItems}
          carouselLabel={sectionTitle}
          slidesLabel="Palace venue photographs"
          previousLabel="Previous photograph"
          nextLabel="Next photograph"
          centerText
        />
      )}

      <p className="relative z-10 mt-6 text-center text-xs font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
        Drag the wheel or use arrows to explore
      </p>
    </section>
  );
}
