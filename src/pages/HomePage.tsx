import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import LogoCardTestimonials from "@/components/showcase/LogoCardTestimonials";
import ProcessRouteLine from "@/components/sections/features/ProcessRouteLine";
import CardWheelGallerySection from "@/components/sections/gallery/CardWheelGallerySection";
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
      <LaserFlow color="var(--accent)" beam={0.5} followPointer={true} ariaLabel="Shamim Palace Top Section">
        <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
          <HeroArchPoster
            title="SHAMIM PALACE"
            script="Banquet"
            labelLeft="LUXURY CELEBRATION VENUE"
            labelRight="MOMINPORE, KOLKATA"
            marquee={[
              "SHAMIM PALACE BANQUET",
              "22 HOSSAIN SHAH ROAD, MOMINPORE, KHIDDERPORE, KOLKATA 700023, WEST BENGAL",
              "OWNER: MD SHAMIM AKTAR",
              "PREMIUM CELEBRATION VENUE",
              "WHERE GRAND CELEBRATIONS BECOME BEAUTIFUL MEMORIES",
              "CAPACITY 1,000 - 1,200 GUESTS"
            ]}
            imageSrc={UPLOADED_IMAGES.img5}
            imageAlt="Palace Venue Main Entrance Gate Architecture at Shamim Palace Banquet in Mominpore Kolkata"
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
              <span>Kolkata's Premier 5-Star Style Venue &bull; Capacity 1,000 – 1,200 Guests</span>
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
              <span>22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023, West Bengal, India &bull; Owner: Md Shamim Aktar</span>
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
      </LaserFlow>

      {/* 2. ABOUT US SECTION */}
      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Warm Hospitality & Five-Star Elegance"
          label="ABOUT SHAMIM PALACE BANQUET"
          placeTitle="Timeless celebrations for every community"
          placeTitleClassName="normal-case font-[family-name:var(--font-script)] text-[#6b0f1a] tracking-normal leading-[1.2] text-[length:clamp(2.75rem,1.2rem+5.5vw,6rem)] [&_[data-word]]:pb-0 [&_[data-word]]:-mx-[0.2em] [&_[data-word]]:-my-[0.22em] [&_[data-word]>div]:px-[0.2em] [&_[data-word]>div]:pt-[0.2em] [&_[data-word]>div]:pb-[0.35em]"
          description="Shamim Palace Banquet offers two fully air-conditioned banquet halls (1st & 2nd Floors), a Ground Floor Dining Hall & Food Court positioned directly behind our Open Air Lawn, and a grand Banquet Hall situated to the left behind the lawn. Owned and managed by Md Shamim Aktar, warmly welcoming all communities at 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023, West Bengal, India."
          note="Where Grand Celebrations Become Beautiful Memories"
          items={[
            {
              imageSrc: UPLOADED_IMAGES.img6,
              imageAlt: "Entrance Lobby at Shamim Palace Banquet"
            },
            {
              imageSrc: UPLOADED_IMAGES.img7,
              imageAlt: "Selfie Point at Shamim Palace Banquet"
            },
            {
              imageSrc: UPLOADED_IMAGES.img2,
              imageAlt: "Illuminated Food Court Buffet Counters with Shamim Palace Sign"
            },
            {
              imageSrc: UPLOADED_IMAGES.img1,
              imageAlt: "Open Air CourtYard Sitting Longue under Glowing Wave Lights"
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
              Our Premium Venue Layout
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
              Shamim Palace Banquet spans multiple expansive levels and outdoor spaces to comfortably accommodate grand celebrations of 1,000 to 1,200 guests. The Ground Floor serves as the dedicated Dining Hall &amp; Food Court, while the 1st and 2nd Floors house fully air-conditioned banquet halls. Outdoors, our Open Air Lawn is accompanied by a Banquet Hall situated to its left and the Dining Hall positioned directly behind it.
            </p>
          </div>

          {/* Photo Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img5}
                alt="Palace Venue Main Entrance Gate Architecture of Shamim Palace Banquet"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">Palace Main Entrance</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-normal">Palace Venue Main Entrance Gate Architecture</h3>
                <p className="text-xs text-white/80 mt-1">Grand entrance gates and exterior palace architecture</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img6}
                alt="Entrance Lobby at Shamim Palace Banquet"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">Welcome Hall</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-normal">Entrance Lobby</h3>
                <p className="text-xs text-white/80 mt-1">Spacious entrance lobby to greet guests with grand hospitality</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img7}
                alt="Selfie Point at Shamim Palace Banquet"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">Photo Corner</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-normal">Selfie Point</h3>
                <p className="text-xs text-white/80 mt-1">Dedicated photo backdrop zone for memorable event pictures</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img2}
                alt="Dedicated Food Court Buffet Setup at Shamim Palace"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">Ground Floor Dining</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-normal">Illuminated Buffet Counters</h3>
                <p className="text-xs text-white/80 mt-1">Custom warm gold illuminated marble serving stations</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm md:col-span-2 lg:col-span-1">
              <img
                src={UPLOADED_IMAGES.img1}
                alt="Open Air CourtYard Sitting Longue at Shamim Palace"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">Courtyard Sitting</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-normal">Open Air CourtYard Sitting Longue</h3>
                <p className="text-xs text-white/80 mt-1">Stunning overhead glowing wave canopy with guest seating</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. THREE FLOORS & OUTDOOR LAYOUT SECTION */}
      <div id="three-floors" data-webild-section="ThreeFloors" data-section="three-floors" className="py-20 bg-card text-card-foreground border-y border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[var(--label-tracking)] text-secondary font-semibold">
              Spacious Multi-Level &amp; Lawn Architecture
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
              Palace Floor Plan &amp; Outdoor Layout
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
                <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  Ground Floor: Dining Hall &amp; Food Court
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  The Ground Floor serves as our dedicated Dining Hall and Food Court, positioned directly behind the Open Air Lawn. Features custom illuminated golden marble buffet counters, dessert display racks, and spacious dining facilities.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                <span>Dining &amp; Food Court</span>
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>

            {/* First Floor AC */}
            <div className="bg-background p-6 rounded-2xl border border-border shadow-sm space-y-4 flex flex-col justify-between hover:border-secondary transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-4">
                  <Wind className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  1st Floor: AC Banquet Hall
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  A fully air-conditioned banquet hall adorned with royal chandelier lighting and elegant interiors—ideal for main wedding ceremonies, Nikah rituals, receptions, and VIP guest hosting.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                <span>Fully Air-Conditioned</span>
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>

            {/* Second Floor AC */}
            <div className="bg-background p-6 rounded-2xl border border-border shadow-sm space-y-4 flex flex-col justify-between hover:border-secondary transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-4">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  2nd Floor: AC Banquet Hall
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  A fully air-conditioned grand banquet hall providing extensive floor space for large family gatherings, formal dinner banquets, and corporate events.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                <span>Fully Air-Conditioned</span>
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>

            {/* Outdoor Lawn & Surrounding Layout */}
            <div className="bg-background p-6 rounded-2xl border border-border shadow-sm space-y-4 flex flex-col justify-between hover:border-secondary transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold mb-2">
                  Outdoor Lawn &amp; Surroundings
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Features an Open Air Lawn with its Tree Canopy Entrance. A Banquet Hall is situated to the left behind the lawn, while the Dining Hall is positioned directly behind the lawn.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                <span>Open Air Lawn &amp; Halls</span>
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
              <span>Ground Floor Dining &amp; Food Court</span>
            </div>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
              Ground Floor Dining Hall &amp; Food Court
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
              At Shamim Palace Banquet, the Ground Floor is specially organized as the Dining Hall and Food Court, positioned directly behind the Open Air Lawn. Equipped with custom illuminated golden marble buffet counters, specialized dessert display racks, Tree Canopy Entrance of the Lawn, and Open Air CourtYard Sitting Longue, it serves 1,000 to 1,200 guests with 5-star comfort and hospitality.
            </p>
          </div>

          {/* Primary 4-Zone Culinary Gallery Showcase (Exclusively Featuring Buffet Counters & Dining Spaces) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Zone 1: Golden Marble Buffet Counters */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img2}
                  alt="Illuminated Gold Marble Buffet Counters at Shamim Palace Dedicated Food Court"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-accent bg-black/40 backdrop-blur-xs px-3 py-1 rounded-full w-fit mb-2 border border-accent/30">
                    Main Buffet Counter Zone
                  </span>
                  <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold text-white">
                    Illuminated Gold Marble Buffet Counters
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Custom warm-lit golden marble buffet counters with glowing "SHAMIM PALACE BANQUET" header branding for an elegant, grand buffet presentation.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                  <span>Golden Marble Lighting</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>

            {/* Zone 2: Backlit Serving Display Stand */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img3}
                  alt="Shamim Palace Food Court Backlit Dessert and Beverage Display Rack"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-accent bg-black/40 backdrop-blur-xs px-3 py-1 rounded-full w-fit mb-2 border border-accent/30">
                    Dessert &amp; Beverage Stand
                  </span>
                  <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold text-white">
                    Backlit Display &amp; Serving Racks
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Specialized multi-tiered illuminated racks for mocktails, appetizers, royal desserts, and sweet counters with glowing backlights.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                  <span>Tiered Dessert Presentation</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>

            {/* Zone 3: Tree Canopy Outdoor Dining */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img4}
                  alt="Tree Canopy Entrance of the Lawn at Shamim Palace"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-accent bg-black/40 backdrop-blur-xs px-3 py-1 rounded-full w-fit mb-2 border border-accent/30">
                    Tree Canopy Entrance
                  </span>
                  <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold text-white">
                    Tree Canopy Entrance of the Lawn
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Picturesque outdoor catering setup beneath a lush natural tree canopy entrance of the lawn, framed by an ornate entry archway.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                  <span>Tree Canopy Entrance of the Lawn</span>
                  <CheckCircle className="w-4 h-4 text-secondary" />
                </div>
              </div>
            </div>

            {/* Zone 4: Open Air CourtYard Sitting Longue */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm group hover:border-secondary transition-all flex flex-col justify-between">
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img
                  src={UPLOADED_IMAGES.img1}
                  alt="Open Air CourtYard Sitting Longue with Glowing Wave Canopy at Shamim Palace"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-accent bg-black/40 backdrop-blur-xs px-3 py-1 rounded-full w-fit mb-2 border border-accent/30">
                    Courtyard Sitting Lounge
                  </span>
                  <h3 className="text-2xl font-[family-name:var(--font-heading)] font-semibold text-white">
                    Open Air CourtYard Sitting Longue
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Spacious outdoor seating zone illuminated by mesmerizing glowing wave lights overhead, perfect for relaxed guest conversation and dining.
                </p>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-secondary uppercase tracking-wider">
                  <span>Open Air CourtYard Sitting Longue</span>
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
                Ground Floor Dining Zone
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Positioned directly behind the Open Air Lawn to keep main ceremony halls clean, fresh, and fragrance-free.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border space-y-3 hover:border-secondary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-[family-name:var(--font-heading)] font-semibold text-lg text-foreground">
                1,000–1,200 Guest Capacity
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Multi-zone dining layout and dual-sided buffet counters accommodating 1,000 to 1,200 guests smoothly.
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
                "Our Ground Floor Dining Hall and Food Court are crafted so every guest feels welcomed and served with 5-star elegance."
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
              title: "Ground Floor Dining & Food Court",
              description: "Spacious dining hall situated directly behind lawn",
              imageSrc: UPLOADED_IMAGES.img4,
              imageAlt: "Ground Floor Dining Hall & Food Court"
            },
            {
              title: "Fully AC 1st & 2nd Floors",
              description: "Two central air-conditioned banquet halls",
              imageSrc: UPLOADED_IMAGES.img2,
              imageAlt: "Air-conditioned banquet floor"
            },
            {
              title: "Open Air Lawn & Left Banquet",
              description: "Open Air Lawn with Banquet hall on left",
              imageSrc: UPLOADED_IMAGES.img1,
              imageAlt: "Open Air Lawn and seating"
            },
            {
              title: "Chandeliers & Decor",
              description: "Royal lighting and sophisticated interiors",
              imageSrc: UPLOADED_IMAGES.img3,
              imageAlt: "Royal chandeliers and stage decor"
            },
            {
              title: "Combined Capacity 1,000–1,200",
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
            <span className="text-xs uppercase tracking-[var(--label-tracking)] text-secondary font-semibold">
              Events We Host
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
              Grand Celebrations &amp; Milestones
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)]">
              Shamim Palace Banquet offers bespoke event arrangements for every occasion, welcoming families and guests across all religions and communities for gatherings of 1,000 to 1,200 guests.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold">Weddings &amp; Nikah</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Grand stage backdrops, floral decorations, and sacred ambiance crafted specifically for unforgettable wedding ceremonies across our AC halls.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <PartyPopper className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold">Grand Receptions</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Spacious seating layouts accommodating 1,000 to 1,200 guests with dedicated Ground Floor Dining access and royal lighting.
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

      {/* HOSPITALITY PROMISE / OWNER STATEMENT / TILTING QUOTE CARDS */}
      <div id="testimonial" data-webild-section="LogoCardTestimonials" data-webild-section-id="LogoCardTestimonials-1" data-section="testimonial" className="py-20 bg-background text-foreground border-y border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[var(--label-tracking)] text-secondary font-semibold">
              Hospitality Promise &amp; Guest Words
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
              Owner's Promise &amp; Hospitality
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
                role: "Owner & Managing Director"
              },
              {
                quote: "With our Ground Floor Dining Hall & Food Court positioned directly behind the Open Air Lawn, two AC banquet halls (1st & 2nd Floors), and a capacity of 1,000 to 1,200 guests, we ensure unmatched comfort at 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023, West Bengal, India.",
                name: "Md Shamim Aktar",
                role: "Owner, Shamim Palace Banquet"
              }
            ]}
          />
        </div>
      </div>

      {/* 8. GALLERY SECTION */}
      <div id="gallery" data-webild-section="CardWheelGallerySection" data-webild-section-id="CardWheelGallerySection-1" data-section="gallery" data-scene data-gallery>
        <CardWheelGallerySection
          sectionTitle="Palace Gallery Showcase"
          subtitle="Where Grand Celebrations Become Beautiful Memories."
          credit="Shamim Palace Banquet, 22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023"
          items={[
            {
              title: "Entrance Lobby",
              subtitle: "Welcoming Venue Entrance",
              imageSrc: UPLOADED_IMAGES.img6,
              imageAlt: "Entrance Lobby at Shamim Palace Banquet"
            },
            {
              title: "Selfie Point",
              subtitle: "Dedicated Event Photo Corner",
              imageSrc: UPLOADED_IMAGES.img7,
              imageAlt: "Selfie Point at Shamim Palace Banquet"
            },
            {
              title: "Open Air CourtYard Sitting Longue",
              subtitle: "Overhead Glowing Wave Canopy & Guest Seating",
              imageSrc: UPLOADED_IMAGES.img1,
              imageAlt: "Open Air CourtYard Sitting Longue"
            },
            {
              title: "Illuminated Gold Marble Buffet Counters",
              subtitle: "Ground Floor Food Court Serving Counters",
              imageSrc: UPLOADED_IMAGES.img2,
              imageAlt: "Illuminated Golden Buffet Serving Counters"
            },
            {
              title: "Backlit Display & Serving Racks",
              subtitle: "Dessert & Beverage Counter Presentation",
              imageSrc: UPLOADED_IMAGES.img3,
              imageAlt: "Backlit Food Court Display Rack"
            },
            {
              title: "Tree Canopy Entrance of the Lawn",
              subtitle: "Al Fresco Dining Area & Entry Archway",
              imageSrc: UPLOADED_IMAGES.img4,
              imageAlt: "Tree Canopy Entrance of the Lawn"
            },
            {
              title: "Palace Venue Main Entrance Gate Architecture",
              subtitle: "Grand Exterior Architecture & Illumination",
              imageSrc: UPLOADED_IMAGES.img5,
              imageAlt: "Palace Venue Main Entrance Gate Architecture"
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
          description="22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023, West Bengal, India — Owner: Md Shamim Aktar"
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
