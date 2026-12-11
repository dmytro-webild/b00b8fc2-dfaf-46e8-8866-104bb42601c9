import LaptopScroll from "@/components/showcase/LaptopScroll";

type HeroArchPosterProps = {
  title?: string;
  script?: string;
  labelLeft?: string;
  labelRight?: string;
  marquee?: string[];
  imageSrc?: string;
  imageAlt?: string;
  cta?: { text: string; href: string };
  intro?: boolean;
  introDelay?: number;
};

const HeroArchPoster = ({
  title = "SHAMIM PALACE",
  script = "Banquet",
  labelLeft = "LUXURY CELEBRATION VENUE",
  labelRight = "MOMINPORE, KOLKATA",
  marquee = [
    "SHAMIM PALACE BANQUET",
    "LUXURY CELEBRATION VENUE",
    "MOMINPORE, KOLKATA"
  ],
  imageSrc = "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175512-bemhm7o8.jpg",
  imageAlt = "Palace Venue Main Entrance Gate Architecture at Shamim Palace Banquet in Mominpore Kolkata",
  cta = { text: "Book Booking Enquiry", href: "#enquiry" },
}: HeroArchPosterProps) => {
  const ticker = marquee.length ? marquee : [""];

  return (
    <section aria-label="Hero Section" className="relative w-full bg-deep text-deep-foreground">
      <LaptopScroll
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        title={
          <div className="flex flex-col items-center justify-center gap-2 max-w-4xl mx-auto px-4">
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs md:text-sm font-semibold uppercase tracking-[var(--label-tracking)] text-accent font-[family-name:var(--font-label)]">
              <span>{labelLeft}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent opacity-80" />
              <span>{labelRight}</span>
            </div>
            
            <div className="relative flex flex-col items-center">
              <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.88] uppercase text-deep-foreground drop-shadow-md">
                {title}
              </h1>
              {script && (
                <p className="font-[family-name:var(--font-script)] text-3xl sm:text-4xl md:text-5xl text-accent -rotate-6 mt-1 self-end leading-none drop-shadow-sm">
                  {script}
                </p>
              )}
            </div>
          </div>
        }
        headerContent={
          cta && (
            <div className="absolute top-6 right-6 z-20">
              <a
                href={cta.href}
                className="btn-secondary border-accent/40 text-accent hover:bg-accent hover:text-secondary-foreground shadow-lg text-xs"
              >
                {cta.text}
              </a>
            </div>
          )
        }
      >
        {/* WEBSITE PREVIEW OVERLAY ON LAPTOP SCREEN */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-between p-4 sm:p-6 text-white pointer-events-none">
          <div className="flex items-center justify-between border-b border-white/20 pb-2">
            <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-accent uppercase font-[family-name:var(--font-label)]">
              {labelLeft}
            </span>
            <span className="text-[9px] sm:text-[11px] text-white/80 font-[family-name:var(--font-label)] uppercase">
              {labelRight}
            </span>
          </div>

          <div className="space-y-1 sm:space-y-2">
            <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-2xl md:text-3xl text-white font-normal leading-tight drop-shadow-sm">
              {title} {script}
            </h3>
          </div>
        </div>
      </LaptopScroll>

      {/* MARQUEE TICKER AT BOTTOM OF SECTION */}
      {ticker.length > 0 && (
        <div className="relative z-10 w-full bg-deep/90 border-t border-accent/20 py-3 overflow-hidden">
          <div className="flex w-max animate-[marquee-horizontal_32s_linear_infinite] motion-reduce:animate-none">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0">
                {[...ticker, ...ticker].map((word, i) => (
                  <p key={i} className="shrink-0 px-6 text-[length:var(--text-label)] font-[family-name:var(--font-label)] uppercase tracking-[var(--label-tracking)] text-accent/90">
                    {word} <span className="mx-2 text-accent/50">&bull;</span>
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroArchPoster;
