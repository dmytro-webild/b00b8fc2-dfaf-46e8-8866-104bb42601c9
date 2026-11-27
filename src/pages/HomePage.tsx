import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import ProcessRouteLine from "@/components/sections/features/ProcessRouteLine";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import CtaPosterPhoto from "@/components/sections/statement/CtaPosterPhoto";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="SHAMIM PALACE"
          script="Banquet"
          labelLeft="WEDDINGS & EVENTS"
          labelRight="MOMINPORE, KOLKATA"
          marquee={[
            "SHAMIM PALACE BANQUET",
            "22 HOSSAIN SHAH ROAD",
            "ROYAL WEDDINGS & RECEPTIONS",
            "OPPOSITE CLOUD 9 APARTMENT",
            "KOLKATA, WEST BENGAL"
          ]}
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/luxury-villa-arches-pool-1600.webp"
          imageAlt="Grand entrance of Shamim Palace Banquet hall in Mominpore Kolkata"
          cta={{
            text: "Book Banquet",
            href: "#pricing"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Royal Celebrations in Kolkata"
          label="PREMIER WEDDING BANQUET HALL IN MOMINPORE"
          placeTitle="S"
          description="Located at 22 Hossain Shah Road, Mominpore (Opposite Cloud 9 Apartment), Shamim Palace Banquet offers grand air-conditioned halls, exquisite chandeliers, spacious catering setups, and dedicated bridal suites for memorable weddings and grand receptions."
          note="Kolkata's finest wedding address"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/arrangement-table-seats-new-year-s-1600.webp?_wi=1",
              imageAlt: "Elegant wedding banquet dining layout"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/trendy-modern-design-twolevel-apartment-with-1600.webp?_wi=1",
              imageAlt: "Spacious air-conditioned banquet hall interior"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "Shamim Palace Banquet hosted our wedding reception flawlessly. The location on Hossain Shah Road opposite Cloud 9 Apartment is prime, the decor was stunning, and our 1,000 guests were comfortably accommodated.",
              name: "Aamir & Shabana Khan",
              role: "Wedding Host in Kolkata"
            },
            {
              quote: "The finest banquet hall in Mominpore. Central air-conditioning, excellent stage lighting, and professional management made our family celebration truly special.",
              name: "Rajesh & Priyadarshini Sen",
              role: "Grand Reception Host"
            }
          ]}
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/santorini-garden-1600.webp"
          imageAlt="Evening banquet celebration setup"
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="The Venue"
          title="Grand AC Banquet Halls, Lavish Stage Decor, and Professional Event Management in Mominpore"
          description="From grand weddings and Nikah ceremonies to anniversaries, corporate galas, and festive receptions, Shamim Palace Banquet brings unmatched elegance to every celebration."
        />
      </div>

      <div id="process" data-webild-section="ProcessRouteLine" data-webild-section-id="ProcessRouteLine-1" data-section="process">
        <ProcessRouteLine
          aside="Venue Highlights"
          items={[
            {
              title: "Grand AC Hall",
              description: "Capacity up to 1,200+ guests",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/luxury-modern-spa-exterior-architecture-1600.webp?_wi=1",
              imageAlt: "Grand banquet hall interior"
            },
            {
              title: "Dining & Buffet Zone",
              description: "Dedicated catering layout",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/arrangement-table-seats-new-year-s-1600.webp?_wi=2",
              imageAlt: "Gourmet buffet and dining hall"
            },
            {
              title: "VIP Bridal Suites",
              description: "Private luxury dressing rooms",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/potted-plant-bed-1600.webp?_wi=1",
              imageAlt: "Luxury bridal room setup"
            },
            {
              title: "Prime Location",
              description: "Opposite Cloud 9 Apt, Mominpore",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/outdoor-swimming-pool-with-umbrella-chair-1600.webp?_wi=1",
              imageAlt: "Illuminated exterior entrance"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="Hall Packages"
          script="Book"
          items={[
            {
              name: "Royal Wedding Package",
              price: "₹85,000",
              period: "per day",
              description: "Full day access to main AC wedding hall, stage decor setup, sound system, and VIP bridal suite.",
              specs: [
                {
                  label: "Capacity",
                  value: "800 Guests"
                },
                {
                  label: "Hall AC",
                  value: "Central"
                },
                {
                  label: "Suites",
                  value: "1 VIP"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/potted-plant-bed-1600.webp?_wi=2",
              imageAlt: "Wedding hall VIP suite",
              cta: {
                text: "Reserve Royal Hall",
                href: "#footer"
              }
            },
            {
              name: "Imperial Grand Palace",
              price: "₹1,40,000",
              period: "per day",
              description: "Combined dual banquet halls, grand dining setup, decorative stage lighting, and 2 VIP bridal suites.",
              specs: [
                {
                  label: "Capacity",
                  value: "1,500 Guests"
                },
                {
                  label: "Parking",
                  value: "Available"
                },
                {
                  label: "Suites",
                  value: "2 VIP"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/luxury-modern-spa-exterior-architecture-1600.webp?_wi=2",
              imageAlt: "Imperial grand banquet hall",
              cta: {
                text: "Reserve Imperial Hall",
                href: "#footer"
              }
            },
            {
              name: "Reception & Party Hall",
              price: "₹60,000",
              period: "per event",
              description: "Ideal for engagement ceremonies, anniversary galas, corporate meets, and intimate receptions.",
              specs: [
                {
                  label: "Capacity",
                  value: "400 Guests"
                },
                {
                  label: "Stage",
                  value: "Included"
                },
                {
                  label: "Catering",
                  value: "Area Access"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/outdoor-swimming-pool-with-umbrella-chair-1600.webp?_wi=2",
              imageAlt: "Reception hall setup",
              cta: {
                text: "Reserve Reception Hall",
                href: "#footer"
              }
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="Kolkata"
          quote="Where timeless traditions meet royal elegance in the heart of Mominpore."
          credit="Shamim Palace Banquet Management"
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
              title: "Bridal Suite Preparation",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/window-shadow-bedroom-wall-1600.webp",
              imageAlt: "Bridal suite"
            },
            {
              title: "Palace Exterior & Grounds",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/olive-trees-1600.webp",
              imageAlt: "Shamim Palace exterior"
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaPosterPhoto" data-webild-section-id="CtaPosterPhoto-1" data-section="cta" data-scene>
        <CtaPosterPhoto
          title="Plan Your Grand Event"
          script="Shamim Palace"
          description="22 Hossain Shah Road, Opposite Cloud 9 Apartment, Mominpore, Kolkata, West Bengal"
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/umbrella-chair-around-swimming-pool-neary-1600.webp"
          imageAlt="Shamim Palace Banquet venue decor"
          primaryButton={{
            text: "Book Your Date",
            href: "tel:+919830012345"
          }}
          secondaryButton={{
            text: "Call +91 98300 12345",
            href: "tel:+919830012345"
          }}
        />
      </div>
    </>
  );
}
