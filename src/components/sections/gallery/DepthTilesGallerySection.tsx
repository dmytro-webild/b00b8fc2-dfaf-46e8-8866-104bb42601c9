import { Sparkles } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import DepthTilesLoop, { type DepthTile } from "@/components/showcase/DepthTilesLoop";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type DepthGalleryItem = {
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt?: string;
};

export type DepthTilesGallerySectionProps = {
  sectionTitle?: string;
  subtitle?: string;
  credit?: string;
  badge?: string;
  items?: DepthGalleryItem[];
  ariaLabel?: string;
  className?: string;
};

export default function DepthTilesGallerySection({
  sectionTitle = "Palace Gallery Showcase",
  subtitle = "Where Grand Celebrations Become Beautiful Memories.",
  credit = "Shamim Palace Banquet, 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023",
  badge = "Palace Venue Gallery",
  items = [],
  ariaLabel = "Palace Gallery Showcase",
  className,
}: DepthTilesGallerySectionProps) {
  const tiles: DepthTile[] = items.map((item) => ({
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt,
    label: item.title,
    subtitle: item.subtitle,
  }));

  return (
    <section
      aria-label={ariaLabel}
      data-scene
      className={cn(
        "relative isolate overflow-x-clip border-y border-border bg-background py-[var(--section-space)] text-foreground",
        className,
      )}
    >
      <div className="relative z-10 mx-auto w-[var(--container)] space-y-4 text-center mb-12 md:mb-16">
        {badge && (
          <div className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-secondary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{badge}</span>
          </div>
        )}

        <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[1.1]">
          {sectionTitle}
        </h2>

        {subtitle && (
          <p className="mx-auto max-w-2xl font-[family-name:var(--font-script)] text-xl leading-relaxed text-muted-foreground md:text-2xl">
            "{subtitle}"
          </p>
        )}

        {credit && (
          <p className="pt-1 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary">
            {credit}
          </p>
        )}
      </div>

      <div className="relative mx-auto w-[var(--container)]">
        <DepthTilesLoop
          items={tiles}
          spread={0.68}
          backScale={0.55}
          stepDuration={1.3}
          autoplay={3.5}
          prevLabel="Previous"
          nextLabel="Next"
          ariaLabel={ariaLabel}
        />
      </div>
    </section>
  );
}
