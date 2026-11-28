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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="relative rounded-2xl overflow-hidden border border-border group shadow-sm">
              <img
                src={UPLOADED_IMAGES.img1}
                alt="Open-Air Courtyard Dining Lounge at Shamim Palace"
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">Open-Air Courtyard</span>
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-normal">Courtyard Dining &amp; Lounge Area</h3>
                <p className="text-xs text-white/80 mt-1">Stunning overhead glowing canopy with comfortable guest lounge seating</p>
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
                <h3 className="text-2xl font-[family-name:var(--font-heading)] font-normal">Spacious Catering &amp; Dining Zone</h3>
                <p className="text-xs text-white/80 mt-1">Custom illuminated golden marble buffet serving counters</p>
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[var(--label-tracking)] text-secondary font-semibold">
                Culinary Experience &amp; Dining Area
              </span>
              <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
                Dedicated Food Court &amp; Dining Area
              </h2>
              <p className="text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
                At Shamim Palace Banquet, food service is given paramount importance. Our dedicated food court and dining zone feature custom illuminated golden marble buffet counters, specialized dessert display racks, and spacious dining layouts designed specifically for grand catering management.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <UtensilsCrossed className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-base">Illuminated Gourmet Buffet Counters</h4>
                    <p className="text-muted-foreground text-sm">Custom-built warm illuminated marble counters with branding display racks for elegant food presentation.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-base">Separate Dining Space &amp; High Throughput</h4>
                    <p className="text-muted-foreground text-sm">Keeps main celebration halls clean and fragrant while easily accommodating up to 800–1,000 guests with smooth buffet flow.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href="#enquiry"
                  className="px-6 py-3 bg-foreground text-background rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span>Book Food Court &amp; Venue</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-md group">
                  <img
                    src={UPLOADED_IMAGES.img2}
                    alt="Illuminated Buffet Counters at Shamim Palace Food Court"
                    className="w-full h-[220px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-3 flex flex-col justify-end text-white">
                    <span className="text-[10px] uppercase font-semibold text-accent">Food Court Counters</span>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-border shadow-md group">
                  <img
                    src={UPLOADED_IMAGES.img3}
                    alt="Shamim Palace Illuminated Dessert & Beverage Rack"
                    className="w-full h-[220px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-3 flex flex-col justify-end text-white">
                    <span className="text-[10px] uppercase font-semibold text-accent">Serving Stand &amp; Display</span>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-border shadow-md group">
                  <img
                    src={UPLOADED_IMAGES.img4}
                    alt="Outdoor Food Court Buffet Setup under Tree Canopy"
                    className="w-full h-[220px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-3 flex flex-col justify-end text-white">
                    <span className="text-[10px] uppercase font-semibold text-accent">Tree Canopy Buffet Zone</span>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-border shadow-md group">
                  <img
                    src={UPLOADED_IMAGES.img1}
                    alt="Courtyard Dining Lounge Area with Overhead Glowing Canopy"
                    className="w-full h-[220px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-3 flex flex-col justify-end text-white">
                    <span className="text-[10px] uppercase font-semibold text-accent">Courtyard Dining Lounge</span>
                  </div>
                </div>
              </div>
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
