import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import ProcessRouteLine from "@/components/sections/features/ProcessRouteLine";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import CtaPosterPhoto from "@/components/sections/statement/CtaPosterPhoto";
import BookingEnquiryForm from "@/components/sections/booking/BookingEnquiryForm";
import { MessageCircle, Phone, MapPin, Sparkles, Building2, Wind, UtensilsCrossed, Users, Award, PartyPopper, Heart, Calendar, Gift, CheckCircle } from "lucide-react";

// ONLY Original Uploaded Photographs (No external/stock photos)
const UPLOADED_IMAGES = {
  // Ref 1: Open-Air Courtyard Dining & Lounge Area with Neon Overhead Canopy
  img1: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175509-r3hzvh9x.jpg",
  // Ref 2: Dedicated Food Court & Buffet Zone with Illuminated Gold Marble Counters & Shamim Palace Sign
  img2: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175510-c7rsgesd.jpg",
  // Ref 3: Food Court Serving Counter & Shamim Palace Backlit Display Rack
  img3: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175511-upeto61h.jpg",
  // Ref 4: Outdoor Food Court Buffet Setup under Tree Canopy with Archway
  img4: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175511-g4kunbdy.jpg",
  // Ref 5: Palace Venue Architecture & Dining Area Ambience
  img5: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175512-bemhm7o8.jpg",
};

export default function HomePage() {
  const whatsappUrl = "https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue.";
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Shamim+Palace";
  const phoneUrl = "tel:+918420466636";

  return (
    <>
      {/* 1. HOME / HERO SECTION */}
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="SHAMIM PALACE"
          script="Banquet"
          labelLeft="LUXURY CELEBRATION VENUE"
          labelRight="MOMINPORE, KOLKATA"
          marquee={[
            "SHAMIM PALACE BANQUET",
            "22 HOSSAIN SHAH ROAD, MOMINPORE, KOLKATA",
            "OWNER: MD SHAMIM AKTAR",
            "PREMIUM CELEBRATION VENUE",
            "WHERE GRAND CELEBRATIONS BECOME BEAUTIFUL MEMORIES",
            "CAPACITY 800 - 1,000 GUESTS"
          ]}
          imageSrc={UPLOADED_IMAGES.img1}
          imageAlt="Shamim Palace Banquet venue decor in Mominpore Kolkata"
          cta={{
            text: "Book Booking Enquiry",
            href: "#enquiry"
          }}
        />
      </div>

      {/* HOMEPAGE HEADLINE & DIRECT ACTION BANNER */}
      <div className="w-full bg-deep text-deep-foreground py-12 px-4 border-b border-accent/20">
        <div className="mx-auto w-[var(--container)] max-w-5xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kolkata's Premier 5-Star Style Venue</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-[family-name:var(--font-heading)] font-normal text-balance tracking-tight">
              SHAMIM PALACE BANQUET
            </h1>
            <p className="text-xl md:text-2xl text-accent font-[family-name:var(--font-heading)] italic tracking-wide">
              Luxury Banquet &amp; Celebration Venue
            </p>
            <p className="text-lg md:text-xl text-deep-foreground/90 font-[family-name:var(--font-script)] text-balance">
              "Where Grand Celebrations Become Beautiful Memories."
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-deep-foreground/80 max-w-2xl mx-auto pt-2">
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            <span>22 Hossain Shah Road, Mominpore, Kolkata, West Bengal, India &bull; Owner: Md Shamim Aktar</span>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-[#25D366] text-white rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:bg-[#20ba5a] transition-all transform hover:-translate-y-0.5 shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>

            <a
              href={phoneUrl}
              className="px-5 py-3 bg-secondary text-secondary-foreground rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:opacity-90 transition-all transform hover:-translate-y-0.5 shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now (+91 84204 66636)</span>
            </a>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 border border-deep-foreground/30 text-deep-foreground rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:bg-deep-foreground/10 transition-colors"
            >
              <MapPin className="w-4 h-4 text-accent" />
              <span>Google Maps Directions</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. ABOUT US SECTION */}
      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Warm Hospitality & Five-Star Elegance"
          label="ABOUT SHAMIM PALACE BANQUET"
          placeTitle="Welcoming Every Religion & Community"
          description="Shamim Palace is a premium celebration destination offering spacious facilities, comfort and hospitality. Owned and managed by Md Shamim Aktar, warmly welcoming every religion and community without discrimination. Located at 22 Hossain Shah Road, Mominpore, Kolkata, West Bengal."
          note="Where Grand Celebrations Become Beautiful Memories"
          items={[
            {
              imageSrc: UPLOADED_IMAGES.img2,
              imageAlt: "Illuminated Food Court Buffet Counters with Shamim Palace Sign"
            },
            {
              imageSrc: UPLOADED_IMAGES.img1,
              imageAlt: "Open-Air Courtyard Dining Lounge under Glowing Wave Lights"
            }
          ]}
        />
      </div>

      {/* 3. OUR VENUE SECTION */}
      <div id="venue" data-webild-section="OurVenue" data-section="venue" className="py-20 bg-background text-foreground border-t border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[var(--label-tracking)] text-secondary font-semibold">
              Palace Spaces &amp; Layout
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
              Our Premium Venue
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)]">
              Shamim Palace Banquet spans multiple expansive floors and dedicated dining areas to comfortably host grand celebrations of 800 to 1,000 guests.
            </p>
          </div>

          {/* Photo Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img1}
                alt="Open-Air Courtyard Dining Lounge at Shamim Palace"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">Open-Air Courtyard</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-normal">Courtyard Dining &amp; Lounge</h3>
                <p className="text-xs text-white/80 mt-1">Stunning overhead glowing wave canopy with guest seating</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img2}
                alt="Dedicated Food Court Buffet Setup at Shamim Palace"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">Dedicated Food Court</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-normal">Illuminated Buffet Counters</h3>
                <p className="text-xs text-white/80 mt-1">Custom warm gold illuminated marble serving stations</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img5}
                alt="Palace Venue Architecture and Dining Ambience at Shamim Palace"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">Palace Ambience</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-normal">Venue Architecture</h3>
                <p className="text-xs text-white/80 mt-1">Spacious multi-floor dining &amp; celebration architecture</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. THREE FLOORS SECTION */}
      <div id="three-floors" data-webild-section="ThreeFloors" data-section="three-floors" className="py-20 bg-card text-card-foreground border-y border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[var(--label-tracking)] text-secondary font-semibold">
              Spacious Multi-Level Architecture
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
              Three Distinct Banquet Floors
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)]">
              Each floor at Shamim Palace Banquet is meticulously crafted to ensure seamless guest flow, climate control, and unmatched luxury.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Ground Floor */}
            <div className="bg-background p-8 rounded-2xl border border-border shadow-sm space-y-5 flex flex-col justify-between hover:border-secondary transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  Ground-Floor Banquet Hall
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Huge and spacious ground-floor banquet hall. Column-free design perfect for grand entrance receptions, floral backdrops, guest greeting lounges, and stage arrangements.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                <span>Spacious &amp; Grand</span>
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>

            {/* First Floor AC */}
            <div className="bg-background p-8 rounded-2xl border border-border shadow-sm space-y-5 flex flex-col justify-between hover:border-secondary transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-4">
                  <Wind className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  First-Floor Banquet Hall
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Fully air-conditioned first-floor banquet hall. Outfitted with royal lighting and chandeliers, ideal for main wedding rituals, Nikah, and VIP guest seating.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                <span>Fully Air-Conditioned</span>
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>

            {/* Second Floor AC */}
            <div className="bg-background p-8 rounded-2xl border border-border shadow-sm space-y-5 flex flex-col justify-between hover:border-secondary transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-4">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  Second-Floor Banquet Hall
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Fully air-conditioned second-floor banquet hall. Offering ample space for extended family gatherings, corporate galas, and formal dinner arrangements.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                <span>Fully Air-Conditioned</span>
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. DEDICATED FOOD COURT & DINING AREA SECTION */}
      <div id="food-court" data-webild-section="FoodCourt" data-section="food-court" className="py-20 bg-background text-foreground border-b border-border">
        <div className="mx-auto w-[var(--container)]">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-secondary/40 bg-card text-secondary text-xs uppercase tracking-widest font-semibold">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>Champagne Gold &amp; Palace Dining</span>
            </div>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
              Dedicated Food Court &amp; Dining Area
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
              At Shamim Palace Banquet, food service is given 5-star priority. Our dedicated food court and dining zone features custom illuminated golden marble buffet counters, specialized dessert display stands, outdoor tree canopy dining, and open-air courtyard lounge seating designed to serve 800 to 1,000 guests in unmatched comfort.
            </p>
          </div>

          {/* Primary 5-Zone Culinary Gallery Showcase (Exclusively User-Uploaded Photographs) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Zone 1: Golden Marble Buffet Counters */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img2}
                  alt="Illuminated Gold Marble Buffet Counters at Shamim Palace Dedicated Food Court"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-accent bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full w-fit mb-1 border border-accent/30">
                    Main Buffet Zone
                  </span>
                  <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold text-white">
                    Illuminated Buffet Counters
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Custom warm-lit golden marble counters with illuminated "SHAMIM PALACE BANQUET" header branding for an elegant, grand buffet presentation.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                  <span>Gold Marble Lighting</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>

            {/* Zone 2: Backlit Serving Display Stand */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img3}
                  alt="Shamim Palace Food Court Backlit Dessert and Beverage Display Rack"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-accent bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full w-fit mb-1 border border-accent/30">
                    Dessert &amp; Drinks Stand
                  </span>
                  <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold text-white">
                    Backlit Display Racks
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Specialized multi-tiered illuminated racks for mocktails, appetizers, royal desserts, and sweet counters with glowing backlights.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                  <span>Tiered Presentation</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>

            {/* Zone 3: Tree Canopy Outdoor Dining */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img4}
                  alt="Outdoor Food Court Buffet Setup Under Tree Canopy at Shamim Palace"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-accent bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full w-fit mb-1 border border-accent/30">
                    Outdoor Dining
                  </span>
                  <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold text-white">
                    Tree Canopy Buffet Zone
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Picturesque outdoor catering setup beneath a lush natural tree canopy, framed by an ornate entry archway for fresh-air dining.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                  <span>Al Fresco Dining</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>

            {/* Zone 4: Open-Air Courtyard Lounge */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img1}
                  alt="Open-Air Courtyard Dining Lounge with Glowing Wave Canopy at Shamim Palace"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-accent bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full w-fit mb-1 border border-accent/30">
                    Courtyard Lounge
                  </span>
                  <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold text-white">
                    Open-Air Dining Lounge
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Spacious outdoor seating zone illuminated by mesmerizing glowing wave lights overhead, perfect for relaxed guest conversation and dining.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                  <span>Wave Light Overhead</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>

            {/* Zone 5: Grand Venue Dining Ambience */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between md:col-span-2 lg:col-span-2">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img5}
                  alt="Shamim Palace Architecture and Grand Dining Area Ambience"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-accent bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full w-fit mb-1 border border-accent/30">
                    Palace Ambience &amp; Layout
                  </span>
                  <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold text-white">
                    High-Capacity Food Court Architecture
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Expansive layout and high-capacity architectural design created to ensure effortless guest movement and flawless catering operations across all 3 floors and courtyard zones.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                  <span>Capacity: 800–1,000 Guests</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>
          </div>

          {/* Key Culinary Specification Cards (4 Pillars of Shamim Palace Dining) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-card p-6 rounded-2xl border border-border space-y-3 hover:border-secondary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-lg text-foreground">
                Dedicated Dining Zone
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Separated from ceremony halls to keep main wedding functions clean, fresh, and fragrance-free.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border space-y-3 hover:border-secondary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-lg text-foreground">
                800–1,000 Capacity Flow
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Dual-sided buffet counter design allows high guest throughput with zero queue bottlenecks.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border space-y-3 hover:border-secondary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-lg text-foreground">
                Illuminated Branding Stands
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Built-in warm LED backlights and display stands for caterer menus, sweet displays, and beverage service.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border space-y-3 hover:border-secondary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-lg text-foreground">
                Warm Palace Hospitality
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Managed personally under the supervision of owner Md Shamim Aktar, welcoming all communities.
              </p>
            </div>
          </div>

          {/* Owner Hospitality Statement & Direct Booking Call-To-Action */}
          <div className="bg-deep text-deep-foreground p-8 md:p-10 rounded-3xl border border-secondary/30 text-center space-y-6">
            <div className="space-y-2 max-w-2xl mx-auto">
              <p className="text-sm uppercase tracking-widest text-accent font-semibold">
                OWNER'S HOSPITALITY PROMISE &bull; MD SHAMIM AKTAR
              </p>
              <p className="text-xl md:text-2xl font-[family-name:var(--font-script)] text-deep-foreground/90 leading-snug">
                "Our food court and dining space are crafted so every guest feels welcomed and served with 5-star elegance."
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#enquiry"
                className="px-6 py-3 bg-secondary text-secondary-foreground rounded-full text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-md"
              >
                Reserve Food Court &amp; Venue
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#25D366] text-white rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-[#20ba5a] transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 6. FACILITIES SECTION */}
      <div id="facilities" data-webild-section="ProcessRouteLine" data-webild-section-id="ProcessRouteLine-1" data-section="facilities">
        <ProcessRouteLine
          aside="Five-Star Facilities"
          items={[
            {
              title: "Spacious Ground Floor",
              description: "Huge welcoming hall & grand stage layout",
              imageSrc: UPLOADED_IMAGES.img1,
              imageAlt: "Spacious ground floor banquet hall"
            },
            {
              title: "Fully AC 1st & 2nd Floors",
              description: "Complete central air-conditioning",
              imageSrc: UPLOADED_IMAGES.img2,
              imageAlt: "Air-conditioned banquet floor"
            },
            {
              title: "Dedicated Food Court",
              description: "Spacious dining & gourmet buffet zone",
              imageSrc: UPLOADED_IMAGES.img4,
              imageAlt: "Gourmet dining food court"
            },
            {
              title: "Chandeliers & Decor",
              description: "Royal lighting and sophisticated interiors",
              imageSrc: UPLOADED_IMAGES.img3,
              imageAlt: "Royal chandeliers and stage decor"
            },
            {
              title: "Combined Capacity 800–1,000",
              description: "Multi-floor capacity for grand events",
              imageSrc: UPLOADED_IMAGES.img5,
              imageAlt: "Shamim Palace multi-floor space"
            }
          ]}
        />
      </div>

      {/* 7. EVENTS SECTION */}
      <div id="events" data-webild-section="Events" data-section="events" className="py-20 bg-card text-card-foreground border-y border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[var(--label-tracking)] text-secondary font-semibold">
              Events We Host
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
              Grand Celebrations &amp; Milestones
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)]">
              Shamim Palace Banquet offers bespoke event arrangements for every occasion, welcoming families and guests across all religions and communities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold">Weddings &amp; Nikah</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Grand stage backdrops, floral decorations, and sacred ambiance crafted specifically for unforgettable wedding ceremonies.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <PartyPopper className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold">Grand Receptions</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Spacious seating layouts accommodating up to 1,000 guests with dedicated food court access and royal lighting.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold">Engagements</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Intimate ring exchange stages with warm ambient chandelier lighting and curated seating arrangements.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <Gift className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold">Birthdays</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Festive birthday party setups with sound system support, balloon/floral decor, and dedicated dining space.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold">Anniversaries &amp; Family Functions</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Milestone anniversary galas and family gatherings celebrating togetherness with champagne gold decor.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold">Corporate Events</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Professional conferences, annual company dinners, award nights, and corporate seminars with complete climate control.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* HOSPITALITY PROMISE / OWNER STATEMENT */}
      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "At Shamim Palace Banquet, we take personal pride in turning every celebration into a grand, beautiful memory. Our venue is dedicated to providing warm hospitality, air-conditioned luxury, and a welcoming environment for families across every religion and community.",
              name: "Md Shamim Aktar",
              role: "Owner & Managing Director"
            },
            {
              quote: "With spacious ground floor, air-conditioned banquet floors, and a dedicated food court, we ensure every guest experiences unmatched comfort and elegance at 22 Hossain Shah Road, Mominpore.",
              name: "Md Shamim Aktar",
              role: "Owner, Shamim Palace Banquet"
            }
          ]}
          imageSrc={UPLOADED_IMAGES.img3}
          imageAlt="Shamim Palace Banquet luxury decor"
        />
      </div>

      {/* 8. GALLERY SECTION */}
      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="Palace"
          quote="Where Grand Celebrations Become Beautiful Memories."
          credit="Shamim Palace Banquet, 22 Hossain Shah Road, Mominpore"
          imageSrc={UPLOADED_IMAGES.img1}
          imageAlt="Open-Air Courtyard Dining & Lounge Area"
          items={[
            {
              title: "Illuminated Buffet Counters",
              imageSrc: UPLOADED_IMAGES.img2,
              imageAlt: "Illuminated Golden Buffet Serving Counters"
            },
            {
              title: "Shamim Palace Display Stand",
              imageSrc: UPLOADED_IMAGES.img3,
              imageAlt: "Backlit Food Court Display Rack"
            },
            {
              title: "Tree Canopy Food Court Zone",
              imageSrc: UPLOADED_IMAGES.img4,
              imageAlt: "Outdoor Food Court Buffet Setup under Canopy"
            },
            {
              title: "Palace Venue Architecture",
              imageSrc: UPLOADED_IMAGES.img5,
              imageAlt: "Shamim Palace Venue Architecture"
            }
          ]}
        />
      </div>

      {/* 9. BOOKING ENQUIRY FORM & CONTACT US SECTION */}
      <div id="contact" data-webild-section="BookingEnquirySection" data-section="contact">
        <BookingEnquiryForm />
      </div>

      {/* FINAL CALL TO ACTION POSTER */}
      <div id="cta" data-webild-section="CtaPosterPhoto" data-webild-section-id="CtaPosterPhoto-1" data-section="cta" data-scene>
        <CtaPosterPhoto
          title="Reserve Your Event Date"
          script="Shamim Palace"
          description="22 Hossain Shah Road, Mominpore, Kolkata, West Bengal, India — Owner: Md Shamim Aktar"
          imageSrc={UPLOADED_IMAGES.img2}
          imageAlt="Shamim Palace Banquet venue decor"
          primaryButton={{
            text: "Submit Booking Enquiry",
            href: "#enquiry"
          }}
          secondaryButton={{
            text: "Call +91 84204 66636",
            href: phoneUrl
          }}
        />
      </div>
    </>
  );
}
