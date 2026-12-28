import SpiralCardColumn, { type SpiralItem } from "@/components/animation/SpiralCardColumn";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Sparkles } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SpiralGallerySectionProps = {
  sectionTitle?: string;
  subtitle?: string;
  credit?: string;
  badge?: string;
  items?: SpiralItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultUploadedImages: SpiralItem[] = [
  {
    title: "Palace Main Entrance Gate Architecture",
    subtitle: "Grand Exterior Architecture & Illumination",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175512-bemhm7o8.jpg?_wi=2",
    imageAlt: "Palace Venue Main Entrance Gate Architecture",
  },
  {
    title: "Entrance Lobby",
    subtitle: "Welcoming Venue Entrance",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1796646368109-wlyar3xz.jpg?_wi=2",
    imageAlt: "Entrance Lobby at Shamim Palace Banquet",
  },
  {
    title: "Selfie Point",
    subtitle: "Dedicated Event Photo Corner",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1796646368110-e9r3r33v.jpg?_wi=2",
    imageAlt: "Selfie Point at Shamim Palace Banquet",
  },
  {
    title: "Illuminated Gold Marble Buffet Counters",
    subtitle: "Ground Floor Food Court Serving Counters",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175510-c7rsgesd.jpg?_wi=2",
    imageAlt: "Illuminated Golden Buffet Serving Counters",
  },
  {
    title: "Backlit Display & Serving Racks",
    subtitle: "Dessert & Beverage Counter Presentation",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175511-upeto61h.jpg?_wi=2",
    imageAlt: "Backlit Food Court Display Rack",
  },
  {
    title: "Tree Canopy Entrance of the Lawn",
    subtitle: "Al Fresco Dining Area & Entry Archway",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175511-g4kunbdy.jpg?_wi=2",
    imageAlt: "Tree Canopy Entrance of the Lawn",
  },
  {
    title: "Open Air CourtYard Sitting Longue",
    subtitle: "Overhead Glowing Wave Canopy & Guest Seating",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175509-r3hzvh9x.jpg?_wi=2",
    imageAlt: "Open Air CourtYard Sitting Longue",
  },
];

export default function SpiralGallerySection({
  sectionTitle = "Palace Gallery Showcase",
  subtitle = "Where Grand Celebrations Become Beautiful Memories.",
  credit = "Shamim Palace Banquet, 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023",
  badge = "Palace Venue Gallery",
  items = defaultUploadedImages,
  ariaLabel = "Palace Gallery Showcase",
  className,
}: SpiralGallerySectionProps) {
  return (
    <section
      aria-label={ariaLabel}
      data-scene
      className={cn("relative bg-background py-[var(--section-space)] text-foreground border-y border-border overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)] text-center space-y-4 mb-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-secondary/40 bg-card text-secondary text-xs uppercase tracking-widest font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{badge}</span>
        </div>

        <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
          {sectionTitle}
        </h2>

        {subtitle && (
          <p className="max-w-2xl mx-auto text-muted-foreground font-[family-name:var(--font-script)] text-xl md:text-2xl leading-relaxed">
            "{subtitle}"
          </p>
        )}

        {credit && (
          <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-secondary font-semibold pt-1">
            {credit}
          </p>
        )}
      </div>

      <div className="relative w-full h-[70vh] md:h-[80vh] min-h-[500px]">
        <SpiralCardColumn items={items} />
      </div>

      <div className="text-center mt-6 text-xs uppercase tracking-[var(--label-tracking)] text-muted-foreground font-medium relative z-10">
        Scroll or drag to turn the photo spiral
      </div>
    </section>
  );
}
