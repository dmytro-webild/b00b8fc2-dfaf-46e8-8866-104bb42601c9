import { useRef } from "react";
import { MessageCircle, Phone, MapPin, Sparkles, CheckCircle } from "lucide-react";
import MirrorStage from "@/components/showcase/MirrorStage";
import { MotionMedia } from "@/components/kit/Media";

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
  modelSrc?: string;
};

const BUST_MODEL = "https://storage.googleapis.com/webild/default/models/bust-marble/model.f0fc871204b2.glb";

export default function HeroArchPoster({
  title = "SHAMIM PALACE",
  script = "Banquet",
  labelLeft = "LUXURY CELEBRATION VENUE",
  labelRight = "MOMINPORE, KOLKATA",
  marquee = [
    "SHAMIM PALACE BANQUET",
    "22 HOSSAIN SHAH ROAD, MOMINPORE, KOLKATA",
    "OWNER: MD SHAMIM AKTAR",
    "PREMIUM CELEBRATION VENUE",
    "WHERE GRAND CELEBRATIONS BECOME BEAUTIFUL MEMORIES",
    "CAPACITY 800 - 1,000 GUESTS",
  ],
  imageSrc = "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175512-bemhm7o8.jpg",
  imageAlt = "Palace Venue Main Entrance Gate Architecture at Shamim Palace Banquet in Mominpore Kolkata",
  cta = { text: "Book Booking Enquiry", href: "#enquiry" },
  modelSrc = BUST_MODEL,
}: HeroArchPosterProps) {
  const trackRef = useRef<HTMLElement>(null);
  const whatsappUrl = "https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue.";
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Shamim+Palace";
  const phoneUrl = "tel:+918420466636";

  const ticker = marquee.length ? marquee : [""];

  return (
    <section ref={trackRef} aria-label="Shamim Palace Hero" className="relative w-full bg-deep text-deep-foreground pt-12 pb-16 overflow-hidden border-b border-accent/20">
      <div className="mx-auto w-[var(--container)] px-4 flex flex-col items-center space-y-10">
        
        {/* HEADER TOP BADGE & TITLES */}
        <div className="text-center space-y-4 max-w-4xl mx-auto pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kolkata's Premier 5-Star Style Venue</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-[family-name:var(--font-heading)] font-normal tracking-tight text-balance">
              {title}{" "}
              {script && (
                <span className="font-[family-name:var(--font-script)] italic text-accent font-normal normal-case inline-block ml-2">
                  {script}
                </span>
              )}
            </h1>
            <p className="text-sm md:text-base text-accent uppercase tracking-[0.25em] font-semibold">
              {labelLeft} &bull; {labelRight}
            </p>
            <p className="text-lg md:text-xl text-deep-foreground/90 font-[family-name:var(--font-script)] text-balance pt-1">
              "Where Grand Celebrations Become Beautiful Memories."
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-deep-foreground/80 max-w-2xl mx-auto pt-1">
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            <span>22 Hossain Shah Road, Mominpore, Kolkata, West Bengal, India &bull; Owner: Md Shamim Aktar</span>
          </div>
        </div>

        {/* DEDICATED 3D MIRROR STAGE REFLECTION SECTION */}
        <div className="w-full relative rounded-3xl overflow-hidden border border-accent/20 bg-black/40 shadow-2xl my-4">
          <div className="absolute top-4 inset-x-0 z-10 flex items-center justify-between px-6 pointer-events-none">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-accent/80 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-accent/30">
              Interactive 3D Product Stage
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-deep-foreground/60 hidden sm:inline-block">
              Glossy Floor Mirror Reflection &bull; Move Mouse to Swing
            </span>
          </div>

          <MirrorStage
            modelSrc={modelSrc}
            title={title}
            glow="#d4af37"
            angle={0}
            tilt={4}
            swing={35}
            light={0.9}
            ariaLabel="Shamim Palace 3D Mirror Stage"
            className="h-[55vh] md:h-[65vh] lg:h-[70vh] w-full"
            titleClassName="font-[family-name:var(--font-heading)] text-accent/15 tracking-widest text-[12vw] lg:text-[10vw]"
          />
        </div>

        {/* VENUE PHOTO & MARQUEE FEATURE ROW */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Main Gate Photo Arch */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-accent/30 group shadow-lg h-64 md:h-72">
            <MotionMedia
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 flex flex-col justify-end">
              <span className="text-[10px] uppercase tracking-widest text-accent font-semibold mb-1">Palace Main Entrance</span>
              <h3 className="text-lg font-[family-name:var(--font-heading)] font-normal text-white">
                Palace Venue Main Entrance Gate Architecture
              </h3>
              <p className="text-xs text-white/80 mt-0.5">Grand entrance gates and exterior palace architecture in Mominpore</p>
            </div>
          </div>

          {/* Marquee & Venue Highlights */}
          <div className="lg:col-span-7 space-y-5 bg-deep-foreground/5 p-6 rounded-2xl border border-deep-foreground/10 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-wider">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span>Venue Highlights &amp; Capacity</span>
              </div>
              <h3 className="text-xl md:text-2xl font-[family-name:var(--font-heading)]">
                Luxury Banquet &amp; Multi-Floor Celebration Venue
              </h3>
              <p className="text-xs md:text-sm text-deep-foreground/80 leading-relaxed">
                Shamim Palace Banquet spans multiple expansive floors with column-free ground floor hall, fully air-conditioned first and second floors, and a dedicated food court serving up to 1,000 guests.
              </p>
            </div>

            {/* Marquee Ticker */}
            {marquee.length > 0 && (
              <div className="w-full overflow-hidden py-2 bg-black/30 rounded-xl border border-accent/20 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
                <div className="flex w-max animate-[marquee-horizontal_32s_linear_infinite] motion-reduce:animate-none">
                  {[0, 1].map((copy) => (
                    <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0">
                      {[...ticker, ...ticker].map((word, i) => (
                        <p key={i} className="shrink-0 px-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                          {word} &bull;
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ACTION BUTTONS & ENQUIRY CTA */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-center">
          <a
            href={cta.href}
            className="px-6 py-3.5 bg-secondary text-secondary-foreground rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:opacity-90 transition-all shadow-md transform hover:-translate-y-0.5"
          >
            <span>{cta.text}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-[#25D366] text-white rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:bg-[#20ba5a] transition-all transform hover:-translate-y-0.5 shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Enquiry</span>
          </a>

          <a
            href={phoneUrl}
            className="px-6 py-3.5 bg-deep-foreground/10 text-deep-foreground border border-deep-foreground/30 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:bg-deep-foreground/20 transition-all transform hover:-translate-y-0.5 shadow-md"
          >
            <Phone className="w-4 h-4 text-accent" />
            <span>Call Now (+91 84204 66636)</span>
          </a>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 border border-deep-foreground/30 text-deep-foreground rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:bg-deep-foreground/10 transition-colors"
          >
            <MapPin className="w-4 h-4 text-accent" />
            <span>Google Maps Directions</span>
          </a>
        </div>

      </div>
    </section>
  );
}
