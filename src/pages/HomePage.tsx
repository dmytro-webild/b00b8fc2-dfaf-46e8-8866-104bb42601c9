import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import LogoCardTestimonials from "@/components/showcase/LogoCardTestimonials";
import ProcessRouteLine from "@/components/sections/features/ProcessRouteLine";
import SpiralGallerySection from "@/components/sections/gallery/SpiralGallerySection";
import LaserFlow from "@/components/showcase/LaserFlow";
import DroppingCardsLoader from "@/components/library/osmo/loaders/DroppingCardsLoader";
import StrandField from "@/components/kit/StrandField";
import CtaPosterPhoto from "@/components/sections/statement/CtaPosterPhoto";
import BookingEnquiryForm from "@/components/sections/booking/BookingEnquiryForm";
import { MessageCircle, Phone, MapPin, Sparkles, Building2, Wind, UtensilsCrossed, Users, Award, PartyPopper, Heart, Calendar, Gift, CheckCircle } from "lucide-react";

// ONLY Original Uploaded Photographs (No external/stock photos)
const UPLOADED_IMAGES = {
  // Ref 1: Open Air CourtYard Sitting Longue with Neon Overhead Canopy
  img1: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175509-r3hzvh9x.jpg",
  // Ref 2: Dedicated Food Court & Buffet Zone with Illuminated Gold Marble Counters & Shamim Palace Sign
  img2: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175510-c7rsgesd.jpg",
  // Ref 3: Food Court Serving Counter & Shamim Palace Backlit Display Rack
  img3: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175511-upeto61h.jpg",
  // Ref 4: Tree Canopy Entrance of the Lawn with Archway
  img4: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175511-g4kunbdy.jpg",
  // Ref 5: Palace Venue Main Entrance Gate Architecture
  img5: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1795885175512-bemhm7o8.jpg",
  // Ref 6: Entrance Lobby
  img6: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1796646368109-wlyar3xz.jpg",
  // Ref 7: Selfie Point
  img7: "https://storage.googleapis.com/webild/users/user_3MgqTKWREUQ8tcN5KuIPNQCVVDt/uploaded-1796646368110-e9r3r33v.jpg",
};

export default function HomePage() {
  const whatsappUrl = "https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue.";
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Shamim+Palace";
  const phoneUrl = "tel:+918420466636";

  return (
    <>
      {/* GLOWING THREADS BACKGROUND THAT FOLLOWS SCROLL */}
      <StrandField />

      {/* DROPPING CARDS LOADER SCREEN */}
      <DroppingCardsLoader
        images={[
          { imageSrc: UPLOADED_IMAGES.img5, imageAlt: "Palace Venue Main Entrance Gate Architecture" },
          { imageSrc: UPLOADED_IMAGES.img6, imageAlt: "Entrance Lobby" },
          { imageSrc: UPLOADED_IMAGES.img7, imageAlt: "Selfie Point" },
          { imageSrc: UPLOADED_IMAGES.img2, imageAlt: "Illuminated Gold Marble Buffet Counters" },
          { imageSrc: UPLOADED_IMAGES.img1, imageAlt: "Open Air CourtYard Sitting Longue" },
          { imageSrc: UPLOADED_IMAGES.img4, imageAlt: "Tree Canopy Entrance of the Lawn" },
          { imageSrc: UPLOADED_IMAGES.img3, imageAlt: "Backlit Display Racks" }
        ]}
      />

      {/* 1. HOME / HERO SECTION WITH LASER FLOW LIGHT BEAM */}
      <LaserFlow color="var(--accent)" beam={0.5} followPointer={true} ariaLabel="Shamim Palace top section">
        <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
          <HeroArchPoster
            title="Shamim Palace"
            script="Banquet"
            labelLeft="Luxury celebration venue"
            labelRight="Mominpore, Kolkata"
            marquee={[
              "Shamim Palace Banquet",
              "22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023, West Bengal",
              "Owner: Md Shamim Aktar",
              "Premium celebration venue",
              "Where grand celebrations become beautiful memories",
              "Capacity 1,000 - 1,200 guests"
            ]}
            imageSrc={UPLOADED_IMAGES.img5}
            imageAlt="Palace venue main entrance gate architecture at Shamim Palace Banquet in Mominpore Kolkata"
            cta={{
              text: "Book enquiry",
              href: "#enquiry"
            }}
          />
        </div>

        {/* HOMEPAGE HEADLINE & DIRECT ACTION BANNER */}
        <div className="w-full bg-deep text-deep-foreground py-12 px-4 border-b border-accent/20">
          <div className="mx-auto w-[var(--container)] max-w-5xl text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-semibold tracking-[0.02em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kolkata's premier 5-star style venue &bull; Capacity 1,000 – 1,200 guests</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-heading)] font-semibold text-balance tracking-normal">
                Shamim Palace Banquet
              </h1>
              <p className="text-2xl md:text-3xl text-accent font-[family-name:var(--font-heading)] tracking-normal">
                Luxury banquet &amp; celebration venue
              </p>
              <p className="text-xl md:text-2xl text-deep-foreground/95 font-[family-name:var(--font-script)] text-balance">
                "Where grand celebrations become beautiful memories."
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-sm md:text-base text-deep-foreground/90 max-w-2xl mx-auto pt-2">
              <MapPin className="w-4 h-4 text-accent shrink-0" />
              <span>22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023, West Bengal, India &bull; Owner: Md Shamim Aktar</span>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#25D366] text-white rounded-full text-sm font-semibold tracking-[0.02em] flex items-center gap-2 hover:bg-[#20ba5a] transition-all transform hover:-translate-y-0.5 shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp enquiry</span>
              </a>

              <a
                href={phoneUrl}
                className="px-5 py-3 bg-secondary text-secondary-foreground rounded-full text-sm font-semibold tracking-[0.02em] flex items-center gap-2 hover:opacity-90 transition-all transform hover:-translate-y-0.5 shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>Call now (+91 84204 66636)</span>
              </a>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 border border-deep-foreground/40 text-deep-foreground rounded-full text-sm font-semibold tracking-[0.02em] flex items-center gap-2 hover:bg-deep-foreground/10 transition-colors"
              >
                <MapPin className="w-4 h-4 text-accent" />
                <span>Google Maps directions</span>
              </a>
            </div>
          </div>
        </div>
      </LaserFlow>

      {/* 2. ABOUT US SECTION */}
      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Warm hospitality & five-star elegance"
          label="About Shamim Palace Banquet"
          placeTitle="Timeless celebrations for every community"
          description="Shamim Palace Banquet offers two fully air-conditioned banquet halls (1st & 2nd floors), a ground floor dining hall & food court positioned directly behind our open air lawn, and a grand banquet hall situated to the left behind the lawn. Owned and managed by Md Shamim Aktar, warmly welcoming all communities at 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023, West Bengal, India."
          note="Where grand celebrations become beautiful memories"
          items={[
            {
              imageSrc: UPLOADED_IMAGES.img6,
              imageAlt: "Entrance lobby at Shamim Palace Banquet"
            },
            {
              imageSrc: UPLOADED_IMAGES.img7,
              imageAlt: "Selfie point at Shamim Palace Banquet"
            },
            {
              imageSrc: UPLOADED_IMAGES.img2,
              imageAlt: "Illuminated food court buffet counters with Shamim Palace sign"
            },
            {
              imageSrc: UPLOADED_IMAGES.img1,
              imageAlt: "Open air courtyard sitting longue under glowing wave lights"
            }
          ]}
        />
      </div>

      {/* 3. OUR VENUE SECTION */}
      <div id="venue" data-webild-section="OurVenue" data-section="venue" className="py-20 bg-background text-foreground border-t border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sm tracking-[var(--label-tracking)] text-secondary font-semibold">
              Palace spaces &amp; layout
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.15]">
              Our premium venue layout
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
              Shamim Palace Banquet spans multiple expansive levels and outdoor spaces to comfortably accommodate grand celebrations of 1,000 to 1,200 guests. The ground floor serves as the dedicated dining hall &amp; food court, while the 1st and 2nd floors house fully air-conditioned banquet halls. Outdoors, our open air lawn is accompanied by a banquet hall situated to its left and the dining hall positioned directly behind it.
            </p>
          </div>

          {/* Photo Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img5}
                alt="Palace venue main entrance gate architecture of Shamim Palace Banquet"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 flex flex-col justify-end text-deep-foreground">
                <span className="text-sm tracking-[0.02em] text-accent font-semibold mb-1">Palace main entrance</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Palace venue main entrance gate architecture</h3>
                <p className="text-sm text-deep-foreground/90 mt-1">Grand entrance gates and exterior palace architecture</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img6}
                alt="Entrance lobby at Shamim Palace Banquet"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 flex flex-col justify-end text-deep-foreground">
                <span className="text-sm tracking-[0.02em] text-accent font-semibold mb-1">Welcome hall</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Entrance lobby</h3>
                <p className="text-sm text-deep-foreground/90 mt-1">Spacious entrance lobby to greet guests with grand hospitality</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img7}
                alt="Selfie point at Shamim Palace Banquet"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 flex flex-col justify-end text-deep-foreground">
                <span className="text-sm tracking-[0.02em] text-accent font-semibold mb-1">Photo corner</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Selfie point</h3>
                <p className="text-sm text-deep-foreground/90 mt-1">Dedicated photo backdrop zone for memorable event pictures</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img2}
                alt="Dedicated food court buffet setup at Shamim Palace"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 flex flex-col justify-end text-deep-foreground">
                <span className="text-sm tracking-[0.02em] text-accent font-semibold mb-1">Ground floor dining</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Illuminated buffet counters</h3>
                <p className="text-sm text-deep-foreground/90 mt-1">Custom warm gold illuminated marble serving stations</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm md:col-span-2 lg:col-span-1">
              <img
                src={UPLOADED_IMAGES.img1}
                alt="Open air courtyard sitting longue at Shamim Palace"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 flex flex-col justify-end text-deep-foreground">
                <span className="text-sm tracking-[0.02em] text-accent font-semibold mb-1">Courtyard sitting</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Open air courtyard sitting longue</h3>
                <p className="text-sm text-deep-foreground/90 mt-1">Stunning overhead glowing wave canopy with guest seating</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. THREE FLOORS & OUTDOOR LAYOUT SECTION */}
      <div id="three-floors" data-webild-section="ThreeFloors" data-section="three-floors" className="py-20 bg-card text-card-foreground border-y border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sm tracking-[var(--label-tracking)] text-secondary font-semibold">
              Spacious multi-level &amp; lawn architecture
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.15]">
              Palace floor plan &amp; outdoor layout
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
              Every level and outdoor zone at Shamim Palace Banquet is meticulously arranged to accommodate 1,000 to 1,200 guests with seamless movement, complete climate control, and unmatched luxury.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Ground Floor */}
            <div className="bg-background p-6 rounded-2xl border border-border shadow-sm space-y-4 flex flex-col justify-between hover:border-secondary transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-4">
                  <UtensilsCrossed className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  Ground floor: dining hall &amp; food court
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  The ground floor serves as our dedicated dining hall and food court, positioned directly behind the open air lawn. Features custom illuminated golden marble buffet counters, dessert display racks, and spacious dining facilities.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-secondary tracking-[0.02em]">
                <span>Dining &amp; food court</span>
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>

            {/* First Floor AC */}
            <div className="bg-background p-6 rounded-2xl border border-border shadow-sm space-y-4 flex flex-col justify-between hover:border-secondary transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-4">
                  <Wind className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  1st floor: AC banquet hall
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  A fully air-conditioned banquet hall adorned with royal chandelier lighting and elegant interiors—ideal for main wedding ceremonies, Nikah rituals, receptions, and VIP guest hosting.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-secondary tracking-[0.02em]">
                <span>Fully air-conditioned</span>
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>

            {/* Second Floor AC */}
            <div className="bg-background p-6 rounded-2xl border border-border shadow-sm space-y-4 flex flex-col justify-between hover:border-secondary transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-4">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  2nd floor: AC banquet hall
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  A fully air-conditioned grand banquet hall providing extensive floor space for large family gatherings, formal dinner banquets, and corporate events.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-secondary tracking-[0.02em]">
                <span>Fully air-conditioned</span>
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>

            {/* Outdoor Lawn & Surrounding Layout */}
            <div className="bg-background p-6 rounded-2xl border border-border shadow-sm space-y-4 flex flex-col justify-between hover:border-secondary transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  Outdoor lawn &amp; surroundings
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Features an open air lawn with its tree canopy entrance. A banquet hall is situated to the left behind the lawn, while the dining hall is positioned directly behind the lawn.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-secondary tracking-[0.02em]">
                <span>Open air lawn &amp; halls</span>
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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-secondary/40 bg-card text-secondary text-sm tracking-[0.02em] font-semibold">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>Ground floor dining &amp; food court</span>
            </div>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.15]">
              Ground floor dining hall &amp; food court
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
              At Shamim Palace Banquet, the ground floor is specially organized as the dining hall and food court, positioned directly behind the open air lawn. Equipped with custom illuminated golden marble buffet counters, specialized dessert display racks, tree canopy entrance of the lawn, and open air courtyard sitting longue, it serves 1,000 to 1,200 guests with 5-star comfort and hospitality.
            </p>
          </div>

          {/* Primary 4-Zone Culinary Gallery Showcase (Exclusively Featuring Buffet Counters & Dining Spaces) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Zone 1: Golden Marble Buffet Counters */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img2}
                  alt="Illuminated gold marble buffet counters at Shamim Palace dedicated food court"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 flex flex-col justify-end text-deep-foreground">
                  <span className="text-xs font-semibold tracking-[0.02em] text-accent bg-black/50 backdrop-blur-xs px-3 py-1 rounded-full w-fit mb-2 border border-accent/30">
                    Main buffet counter zone
                  </span>
                  <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold text-deep-foreground">
                    Illuminated gold marble buffet counters
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-base text-muted-foreground leading-relaxed">
                  Custom warm-lit golden marble buffet counters with glowing "Shamim Palace Banquet" header branding for an elegant, grand buffet presentation.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-secondary tracking-[0.02em]">
                  <span>Golden marble lighting</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>

            {/* Zone 2: Backlit Serving Display Stand */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img3}
                  alt="Shamim Palace food court backlit dessert and beverage display rack"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 flex flex-col justify-end text-deep-foreground">
                  <span className="text-xs font-semibold tracking-[0.02em] text-accent bg-black/50 backdrop-blur-xs px-3 py-1 rounded-full w-fit mb-2 border border-accent/30">
                    Dessert &amp; beverage stand
                  </span>
                  <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold text-deep-foreground">
                    Backlit display &amp; serving racks
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-base text-muted-foreground leading-relaxed">
                  Specialized multi-tiered illuminated racks for mocktails, appetizers, royal desserts, and sweet counters with glowing backlights.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-secondary tracking-[0.02em]">
                  <span>Tiered dessert presentation</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>

            {/* Zone 3: Tree Canopy Outdoor Dining */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img4}
                  alt="Tree canopy entrance of the lawn at Shamim Palace"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 flex flex-col justify-end text-deep-foreground">
                  <span className="text-xs font-semibold tracking-[0.02em] text-accent bg-black/50 backdrop-blur-xs px-3 py-1 rounded-full w-fit mb-2 border border-accent/30">
                    Tree canopy entrance
                  </span>
                  <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold text-deep-foreground">
                    Tree canopy entrance of the lawn
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-base text-muted-foreground leading-relaxed">
                  Picturesque outdoor catering setup beneath a lush natural tree canopy entrance of the lawn, framed by an ornate entry archway.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-secondary tracking-[0.02em]">
                  <span>Tree canopy entrance of the lawn</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>

            {/* Zone 4: Open Air CourtYard Sitting Longue */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img1}
                  alt="Open air courtyard sitting longue with glowing wave canopy at Shamim Palace"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 flex flex-col justify-end text-deep-foreground">
                  <span className="text-xs font-semibold tracking-[0.02em] text-accent bg-black/50 backdrop-blur-xs px-3 py-1 rounded-full w-fit mb-2 border border-accent/30">
                    Courtyard sitting lounge
                  </span>
                  <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold text-deep-foreground">
                    Open air courtyard sitting longue
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-base text-muted-foreground leading-relaxed">
                  Spacious outdoor seating zone illuminated by mesmerizing glowing wave lights overhead, perfect for relaxed guest conversation and dining.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-secondary tracking-[0.02em]">
                  <span>Open air courtyard sitting longue</span>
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
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-xl text-foreground">
                Ground floor dining zone
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Positioned directly behind the open air lawn to keep main ceremony halls clean, fresh, and fragrance-free.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border space-y-3 hover:border-secondary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-xl text-foreground">
                1,000–1,200 guest capacity
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Multi-zone dining layout and dual-sided buffet counters accommodating 1,000 to 1,200 guests smoothly.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border space-y-3 hover:border-secondary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-xl text-foreground">
                Illuminated branding stands
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Built-in warm LED backlights and display stands for caterer menus, sweet displays, and beverage service.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border space-y-3 hover:border-secondary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-xl text-foreground">
                Warm palace hospitality
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Managed personally under the supervision of owner Md Shamim Aktar, welcoming all communities.
              </p>
            </div>
          </div>

          {/* Owner Hospitality Statement & Direct Booking Call-To-Action */}
          <div className="bg-deep text-deep-foreground p-8 md:p-10 rounded-3xl border border-secondary/30 text-center space-y-6">
            <div className="space-y-2 max-w-2xl mx-auto">
              <p className="text-base tracking-[0.02em] text-accent font-semibold">
                Owner's hospitality promise &bull; Md Shamim Aktar
              </p>
              <p className="text-2xl md:text-3xl font-[family-name:var(--font-script)] text-deep-foreground/95 leading-snug">
                "Our ground floor dining hall and food court are crafted so every guest feels welcomed and served with 5-star elegance."
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#enquiry"
                className="px-6 py-3 bg-secondary text-secondary-foreground rounded-full text-sm font-semibold tracking-[0.02em] hover:opacity-90 transition-opacity shadow-md"
              >
                Reserve food court &amp; venue
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#25D366] text-white rounded-full text-sm font-semibold tracking-[0.02em] inline-flex items-center gap-2 hover:bg-[#20ba5a] transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 6. FACILITIES SECTION */}
      <div id="facilities" data-webild-section="ProcessRouteLine" data-webild-section-id="ProcessRouteLine-1" data-section="facilities">
        <ProcessRouteLine
          aside="Five-star facilities"
          items={[
            {
              title: "Ground floor dining & food court",
              description: "Spacious dining hall situated directly behind lawn",
              imageSrc: UPLOADED_IMAGES.img4,
              imageAlt: "Ground floor dining hall & food court"
            },
            {
              title: "Fully AC 1st & 2nd floors",
              description: "Two central air-conditioned banquet halls",
              imageSrc: UPLOADED_IMAGES.img2,
              imageAlt: "Air-conditioned banquet floor"
            },
            {
              title: "Open air lawn & left banquet",
              description: "Open air lawn with banquet hall on left",
              imageSrc: UPLOADED_IMAGES.img1,
              imageAlt: "Open air lawn and seating"
            },
            {
              title: "Chandeliers & decor",
              description: "Royal lighting and sophisticated interiors",
              imageSrc: UPLOADED_IMAGES.img3,
              imageAlt: "Royal chandeliers and stage decor"
            },
            {
              title: "Combined capacity 1,000–1,200",
              description: "Host grand celebrations of 1,000 to 1,200 guests",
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
            <span className="text-sm tracking-[var(--label-tracking)] text-secondary font-semibold">
              Events we host
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.15]">
              Grand celebrations &amp; milestones
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)]">
              Shamim Palace Banquet offers bespoke event arrangements for every occasion, welcoming families and guests across all religions and communities for gatherings of 1,000 to 1,200 guests.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Weddings &amp; Nikah</h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Grand stage backdrops, floral decorations, and sacred ambiance crafted specifically for unforgettable wedding ceremonies across our AC halls.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <PartyPopper className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Grand receptions</h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Spacious seating layouts accommodating 1,000 to 1,200 guests with dedicated ground floor dining access and royal lighting.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Engagements</h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Intimate ring exchange stages with warm ambient chandelier lighting and curated seating arrangements.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Gift className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Birthdays</h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Festive birthday party setups with sound system support, balloon/floral decor, and dedicated dining space.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Anniversaries &amp; family functions</h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Milestone anniversary galas and family gatherings celebrating togetherness with champagne gold decor.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold">Corporate events</h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Professional conferences, annual company dinners, award nights, and corporate seminars with complete climate control.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* HOSPITALITY PROMISE / OWNER STATEMENT / TILTING QUOTE CARDS */}
      <div id="testimonial" data-webild-section="LogoCardTestimonials" data-webild-section-id="LogoCardTestimonials-1" data-section="testimonial" className="py-20 bg-background text-foreground border-y border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sm tracking-[var(--label-tracking)] text-secondary font-semibold">
              Hospitality promise &amp; guest words
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.15]">
              Owner's promise &amp; hospitality
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
              At Shamim Palace Banquet, we take personal pride in turning every celebration into a grand, beautiful memory with 5-star elegance for 1,000 to 1,200 guests.
            </p>
          </div>

          <LogoCardTestimonials
            items={[
              {
                quote: "At Shamim Palace Banquet, we take personal pride in turning every celebration into a grand, beautiful memory. Our venue is dedicated to providing warm hospitality, air-conditioned luxury, and a welcoming environment for families across every religion and community.",
                name: "Md Shamim Aktar",
                role: "Owner & managing director"
              },
              {
                quote: "With our ground floor dining hall & food court positioned directly behind the open air lawn, two AC banquet halls (1st & 2nd floors), and a capacity of 1,000 to 1,200 guests, we ensure unmatched comfort at 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023, West Bengal, India.",
                name: "Md Shamim Aktar",
                role: "Owner, Shamim Palace Banquet"
              }
            ]}
          />
        </div>
      </div>

      {/* 8. GALLERY SECTION */}
      <div id="gallery" data-webild-section="SpiralGallerySection" data-webild-section-id="SpiralGallerySection-1" data-section="gallery" data-scene data-gallery>
        <SpiralGallerySection
          sectionTitle="Palace gallery showcase"
          subtitle="Where grand celebrations become beautiful memories."
          credit="Shamim Palace Banquet, 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023"
          items={[
            {
              title: "Entrance lobby",
              subtitle: "Welcoming venue entrance",
              imageSrc: UPLOADED_IMAGES.img6,
              imageAlt: "Entrance lobby at Shamim Palace Banquet"
            },
            {
              title: "Selfie point",
              subtitle: "Dedicated event photo corner",
              imageSrc: UPLOADED_IMAGES.img7,
              imageAlt: "Selfie point at Shamim Palace Banquet"
            },
            {
              title: "Open air courtyard sitting longue",
              subtitle: "Overhead glowing wave canopy & guest seating",
              imageSrc: UPLOADED_IMAGES.img1,
              imageAlt: "Open air courtyard sitting longue"
            },
            {
              title: "Illuminated gold marble buffet counters",
              subtitle: "Ground floor food court serving counters",
              imageSrc: UPLOADED_IMAGES.img2,
              imageAlt: "Illuminated golden buffet serving counters"
            },
            {
              title: "Backlit display & serving racks",
              subtitle: "Dessert & beverage counter presentation",
              imageSrc: UPLOADED_IMAGES.img3,
              imageAlt: "Backlit food court display rack"
            },
            {
              title: "Tree canopy entrance of the lawn",
              subtitle: "Al fresco dining area & entry archway",
              imageSrc: UPLOADED_IMAGES.img4,
              imageAlt: "Tree canopy entrance of the lawn"
            },
            {
              title: "Palace venue main entrance gate architecture",
              subtitle: "Grand exterior architecture & illumination",
              imageSrc: UPLOADED_IMAGES.img5,
              imageAlt: "Palace venue main entrance gate architecture"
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
          title="Reserve your event date"
          script="Shamim Palace"
          description="22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023, West Bengal, India — Owner: Md Shamim Aktar"
          imageSrc={UPLOADED_IMAGES.img2}
          imageAlt="Shamim Palace Banquet venue decor"
          primaryButton={{
            text: "Submit booking enquiry",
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
