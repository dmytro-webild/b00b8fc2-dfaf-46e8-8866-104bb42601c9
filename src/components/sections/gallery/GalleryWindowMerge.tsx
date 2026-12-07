import LiquidGlassCarousel, { type LiquidGlassItem } from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type GalleryItem = {
  title: string;
  imageSrc: string;
  imageAlt?: string;
  subtitle?: string;
};

export type GalleryWindowMergeProps = {
  word?: string;
  quote?: string;
  credit?: string;
  imageSrc?: string;
  imageAlt?: string;
  items?: GalleryItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultUploadedImages = {
  img1: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175509-r3hzvh9x.jpg",
  img2: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175510-c7rsgesd.jpg",
  img3: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175511-upeto61h.jpg",
  img4: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175511-g4kunbdy.jpg",
  img5: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175512-bemhm7o8.jpg",
};

const defaultItems: GalleryItem[] = [
  {
    title: "Open Air CourtYard Sitting Longue",
    subtitle: "Glowing Wave Overhead Canopy & Guest Seating",
    imageSrc: defaultUploadedImages.img1,
    imageAlt: "Open Air CourtYard Sitting Longue",
  },
  {
    title: "Illuminated Gold Marble Buffet Counters",
    subtitle: "Dedicated Food Court Serving Counter Zone",
    imageSrc: defaultUploadedImages.img2,
    imageAlt: "Illuminated Golden Buffet Serving Counters",
  },
  {
    title: "Backlit Display & Serving Racks",
    subtitle: "Multi-Tiered Dessert & Beverage Counters",
    imageSrc: defaultUploadedImages.img3,
    imageAlt: "Backlit Food Court Display Rack",
  },
  {
    title: "Tree Canopy Entrance of the Lawn",
    subtitle: "Al Fresco Dining Area Framed by Ornate Archway",
    imageSrc: defaultUploadedImages.img4,
    imageAlt: "Tree Canopy Entrance of the Lawn",
  },
  {
    title: "Palace Venue Main Entrance Gate Architecture",
    subtitle: "Grand Entrance Architecture & Illumination",
    imageSrc: defaultUploadedImages.img5,
    imageAlt: "Palace Venue Main Entrance Gate Architecture",
  },
];

export default function GalleryWindowMerge({
  word = "Palace",
  quote = "Where Grand Celebrations Become Beautiful Memories.",
  credit = "Shamim Palace Banquet, 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023",
  imageSrc,
  imageAlt,
  items = defaultItems,
  ariaLabel,
  className,
}: GalleryWindowMergeProps) {
  // Build items array incorporating main imageSrc if provided and unique
  const allRawItems: GalleryItem[] = [];

  if (imageSrc && !items.some((it) => it.imageSrc === imageSrc)) {
    allRawItems.push({
      title: "Open Air CourtYard Sitting Longue",
      subtitle: "Open-Air Celebration Space",
      imageSrc,
      imageAlt: imageAlt ?? "Open Air CourtYard Sitting Longue",
    });
  }

  allRawItems.push(...items);

  const carouselItems: LiquidGlassItem[] = allRawItems.map((item) => ({
    image: item.imageSrc,
    title: item.title,
    subtitle: item.subtitle,
    alt: item.imageAlt ?? item.title,
  }));

  return (
    <section
      aria-label={ariaLabel ?? `${word} Gallery`}
      data-scene
      className={cn("relative bg-background py-[var(--section-space)] text-foreground border-y border-border overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)] text-center space-y-4 mb-8">
        <span className="text-xs uppercase tracking-[var(--label-tracking)] text-secondary font-semibold">
          Palace Venue Gallery
        </span>

        <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
          {word ? `${word} Gallery` : "Shamim Palace Gallery"}
        </h2>

        {quote && (
          <p className="max-w-2xl mx-auto text-muted-foreground font-[family-name:var(--font-script)] text-xl md:text-2xl leading-relaxed">
            "{quote}"
          </p>
        )}

        {credit && (
          <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-secondary font-semibold pt-1">
            {credit}
          </p>
        )}
      </div>

      <div className="relative w-full">
        <LiquidGlassCarousel items={carouselItems} lensColor="#c5a059" />
      </div>
    </section>
  );
}
