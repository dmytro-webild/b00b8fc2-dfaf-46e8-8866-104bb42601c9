import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import ProcessRouteLine from "@/components/sections/features/ProcessRouteLine";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import CtaPosterPhoto from "@/components/sections/statement/CtaPosterPhoto";
import BookingEnquiryForm from "@/components/sections/booking/BookingEnquiryForm";
import { MessageCircle, Phone, MapPin, Sparkles, Building2, Wind, UtensilsCrossed, Users, Award, PartyPopper, Heart, Calendar, Gift } from "lucide-react";

export default function HomePage() {
  const whatsappUrl = "https://wa.me/919830012345?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue.";
  const mapsUrl = "https://maps.google.com/?q=22+Hossain+Shah+Road,+Mominpore,+Kolkata,+West+Bengal+700023";
  const phoneUrl = "tel:+919830012345";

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
            "22 HOSSAIN SHAH ROAD",
            "LUXURY BANQUET & CELEBRATION VENUE",
            "WHERE GRAND CELEBRATIONS BECOME BEAUTIFUL MEMORIES",
            "CAPACITY 800-1,000 GUESTS",
            "OPPOSITE CLOUD 9 APARTMENT"
          ]}
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/luxury-villa-arches-pool-1600.webp"
          imageAlt="Grand entrance of Shamim Palace Banquet hall in Mominpore Kolkata"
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
              SHAMIM PALACE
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
            <span>22 Hossain Shah Road, Mominpore, Kolkata, West Bengal, India (Opposite Cloud 9 Apartment)</span>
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
              <span>Call Now (+91 98300 12345)</span>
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
          title="Five-Star Palace Style Celebrations"
          label="PREMIER WEDDING & CELEBRATION VENUE IN MOMINPORE, KOLKATA"
          placeTitle="Inclusive Luxury"
          description="Located at 22 Hossain Shah Road, Mominpore (Opposite Cloud 9 Apartment), Shamim Palace Banquet is Kolkata's distinguished destination for grand weddings, receptions, engagements, birthdays, anniversaries, and family celebrations. Welcoming all religions and communities, our venue combines a subtle Islamic-inspired luxury architecture with warm, universal hospitality."
          note="Where Grand Celebrations Become Beautiful Memories"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/arrangement-table-seats-new-year-s-1600.webp?_wi=1",
              imageAlt: "Elegant wedding banquet dining layout"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/trendy-modern-design-twolevel-apartment-with-1600.webp?_wi=1",
              imageAlt: "Spacious air-conditioned banquet hall interior with chandeliers"
            }
          ]}
        />
      </div>

      {/* 3. OUR VENUE & FLOORS SECTION */}
      <div id="venue" data-webild-section="OurVenue" data-section="venue" className="py-20 bg-background text-foreground border-t border-border">
        <div className="mx-auto w-[var(--container)]">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[var(--label-tracking)] text-secondary font-semibold">
              Palace Architecture &amp; Spaces
            </span>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1]">
              Our Venue &amp; Floor Breakdown
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body-lg)]">
              Shamim Palace Banquet spans multiple expansive levels specifically designed to accommodate up to 800–1,000 guests with maximum comfort, privacy, and grandeur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Ground Floor */}
            <div className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-sm flex flex-col justify-between hover:border-secondary/50 transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-6">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-[family-name:var(--font-heading)] mb-2 font-semibold">
                  Spacious Ground Floor
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Huge and column-free banquet hall ideal for main entrance receptions, flower backdrops, guest greeting lounges, and grand stage displays.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 text-xs font-semibold uppercase tracking-wider text-secondary">
                Capacity: Multi-purpose Reception
              </div>
            </div>

            {/* First Floor AC */}
            <div className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-sm flex flex-col justify-between hover:border-secondary/50 transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-6">
                  <Wind className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-[family-name:var(--font-heading)] mb-2 font-semibold">
                  First Floor (Fully AC)
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Fully air-conditioned floor adorned with crystal chandeliers and luxury lighting, perfect for Nikah, main wedding rituals, and VIP guest seating.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 text-xs font-semibold uppercase tracking-wider text-secondary">
                Fully Air-Conditioned
              </div>
            </div>

            {/* Second Floor AC */}
            <div className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-sm flex flex-col justify-between hover:border-secondary/50 transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-6">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-[family-name:var(--font-heading)] mb-2 font-semibold">
                  Second Floor (Fully AC)
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Second fully air-conditioned floor offering ample space for extended family gatherings, corporate galas, and formal ceremonies.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 text-xs font-semibold uppercase tracking-wider text-secondary">
                Fully Air-Conditioned
              </div>
            </div>

            {/* Food Court */}
            <div className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-sm flex flex-col justify-between hover:border-secondary/50 transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center mb-6">
                  <UtensilsCrossed className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-[family-name:var(--font-heading)] mb-2 font-semibold">
                  Dedicated Food Court
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Separate, dedicated food court and dining zone designed for seamless buffet catering, warm food management, and comfortable dining.
                </p>
              </div>
              <div className="pt-4 border-t border-border/60 text-xs font-semibold uppercase tracking-wider text-secondary">
                Catering &amp; Buffet Zone
              </div>
            </div>
          </div>

          {/* Overall Capacity Banner */}
          <div className="mt-10 p-8 rounded-2xl bg-deep text-deep-foreground flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                <Users className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-2xl font-[family-name:var(--font-heading)]">Overall Capacity: 800 – 1,000 Guests</h4>
                <p className="text-sm text-deep-foreground/80">Spacious multi-level arrangement ensuring every guest enjoys grand hospitality.</p>
              </div>
            </div>
            <a
              href="#enquiry"
              className="px-6 py-3 bg-secondary text-secondary-foreground rounded-full text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity shrink-0"
            >
              Check Availability
            </a>
          </div>
        </div>
      </div>

      {/* 4. FACILITIES SECTION */}
      <div id="facilities" data-webild-section="ProcessRouteLine" data-webild-section-id="ProcessRouteLine-1" data-section="facilities">
        <ProcessRouteLine
          aside="Five-Star Facilities"
          items={[
            {
              title: "Spacious Ground Floor",
              description: "Huge welcoming hall & grand stage layout",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/luxury-modern-spa-exterior-architecture-1600.webp?_wi=1",
              imageAlt: "Spacious ground floor banquet hall"
            },
            {
              title: "Fully AC 1st & 2nd Floors",
              description: "Complete central air-conditioning",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/trendy-modern-design-twolevel-apartment-with-1600.webp?_wi=1",
              imageAlt: "Air-conditioned banquet floor"
            },
            {
              title: "Dedicated Food Court",
              description: "Spacious dining & gourmet buffet zone",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/arrangement-table-seats-new-year-s-1600.webp?_wi=2",
              imageAlt: "Gourmet dining food court"
            },
            {
              title: "Chandeliers & Decor",
              description: "Royal lighting and sophisticated interiors",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/potted-plant-bed-1600.webp?_wi=1",
              imageAlt: "Royal chandeliers and stage decor"
            },
            {
              title: "VIP Bridal Suites",
              description: "Private dressing & preparation rooms",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/window-shadow-bedroom-wall-1600.webp?_wi=1",
              imageAlt: "VIP bridal dressing room"
            },
            {
              title: "Elevator & 100% Backup",
              description: "Elevator access & heavy power generator backup",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/outdoor-swimming-pool-with-umbrella-chair-1600.webp?_wi=1",
              imageAlt: "Palace exterior & elevator access"
            }
          ]}
        />
      </div>

      {/* 5. EVENTS SECTION */}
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
              <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold">Anniversaries</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Milestone anniversary galas celebrating love with elegant champagne gold decor and customized photo backdrops.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border space-y-4 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-[family-name:var(--font-heading)] font-semibold">Family Celebrations</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Welcoming atmosphere for all cultural gatherings, baby showers, reunion dinners, and family get-togethers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* TESTIMONIAL / HOST EXPERIENCES */}
      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "Shamim Palace Banquet hosted our wedding reception flawlessly. The location on Hossain Shah Road opposite Cloud 9 Apartment is prime, the chandeliers and decor were stunning, and our 1,000 guests were comfortably accommodated.",
              name: "Aamir & Shabana Khan",
              role: "Wedding Host in Kolkata"
            },
            {
              quote: "The finest banquet hall in Mominpore. Central air-conditioning, dedicated food court, excellent stage lighting, and professional management made our family celebration truly special.",
              name: "Rajesh & Priyadarshini Sen",
              role: "Grand Reception Host"
            }
          ]}
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/santorini-garden-1600.webp"
          imageAlt="Evening banquet celebration setup"
        />
      </div>

      {/* 6. GALLERY SECTION */}
      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="Kolkata"
          quote="Where Grand Celebrations Become Beautiful Memories."
          credit="Shamim Palace Banquet, 22 Hossain Shah Road, Mominpore"
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/woman-enjoying-book-while-traveling-1600.webp"
          imageAlt="Festive venue reception light setup"
          items={[
            {
              title: "Royal Chandelier Interior",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/trendy-modern-design-twolevel-apartment-with-1600.webp?_wi=2",
              imageAlt: "Royal chandelier hall"
            },
            {
              title: "Grand Wedding Banquet Table",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/arrangement-table-seats-new-year-s-1600.webp?_wi=3",
              imageAlt: "Wedding banquet table"
            },
            {
              title: "VIP Dressing Room",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/window-shadow-bedroom-wall-1600.webp?_wi=2",
              imageAlt: "VIP dressing suite"
            },
            {
              title: "Palace Exterior & Grounds",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/olive-trees-1600.webp",
              imageAlt: "Shamim Palace exterior"
            }
          ]}
        />
      </div>

      {/* 7. BOOKING ENQUIRY FORM & CONTACT US SECTION */}
      <div id="contact" data-webild-section="BookingEnquirySection" data-section="contact">
        <BookingEnquiryForm />
      </div>

      {/* FINAL CALL TO ACTION POSTER */}
      <div id="cta" data-webild-section="CtaPosterPhoto" data-webild-section-id="CtaPosterPhoto-1" data-section="cta" data-scene>
        <CtaPosterPhoto
          title="Reserve Your Event Date"
          script="Shamim Palace"
          description="22 Hossain Shah Road, Mominpore, Kolkata, West Bengal, India — Opposite Cloud 9 Apartment"
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/umbrella-chair-around-swimming-pool-neary-1600.webp"
          imageAlt="Shamim Palace Banquet venue decor"
          primaryButton={{
            text: "Submit Booking Enquiry",
            href: "#enquiry"
          }}
          secondaryButton={{
            text: "Call +91 98300 12345",
            href: phoneUrl
          }}
        />
      </div>
    </>
  );
}
