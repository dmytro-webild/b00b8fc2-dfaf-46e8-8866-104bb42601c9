import DepthTilesLoop, { type DepthTile } from "@/components/showcase/DepthTilesLoop";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Sparkles } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type DepthTilesGallerySectionProps = {
  sectionTitle?: string;
  subtitle?: string;
  credit?: string;
  badge?: string;
  items: DepthTile[];
  ariaLabel?: string;
  className?: string;
};

export default function DepthTilesGallerySection({
  sectionTitle = "Palace Gallery Showcase",
  subtitle = "Where Grand Celebrations Become Beautiful Memories.",
  credit = "Shamim Palace Banquet, 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023",
  badge = "Palace Venue Gallery",
  items,
  ariaLabel = "Palace Gallery Showcase",
  className,
}: DepthTilesGallerySectionProps) {
  return (
    <section
      aria-label={ariaLabel}
      data-scene
      className={cn(
        "relative overflow-x-clip border-y border-border bg-background py-[var(--section-space)] text-foreground",
        className,
      )}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto mb-12 max-w-3xl space-y-4 text-center md:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-secondary">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{badge}</span>
          </div>

          <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
            {sectionTitle}
          </h2>

          {subtitle && (
            <p className="mx-auto max-w-2xl font-[family-name:var(--font-script)] text-xl leading-relaxed text-muted-foreground md:text-2xl">
              &ldquo;{subtitle}&rdquo;
            </p>
          )}

          {credit && (
            <p className="pt-1 text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary">
              {credit}
            </p>
          )}
        </div>

        <DepthTilesLoop
          items={items}
          spread={0.65}
          backScale={0.5}
          stepDuration={1.4}
          autoplay={3.5}
          ariaLabel={ariaLabel}
        />
      </div>
    </section>
  );
}
