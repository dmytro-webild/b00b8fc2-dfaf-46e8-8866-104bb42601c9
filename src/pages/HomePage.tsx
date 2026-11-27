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
          title="Villa Solenne"
          script="Mallorca"
          labelLeft="Four villas"
          labelRight="one quiet hill"
          marquee={[
            "Own pool",
            "Olive hills",
            "Sea air"
          ]}
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/luxury-villa-arches-pool-1600.webp"
          imageAlt="Stone villa with arched loggia, roses and striped loungers by the pool"
          cta={{
            text: "Book a villa",
            href: "#footer"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Above the cove"
          label="Four villas in the olive hills of Mallorca"
          placeTitle="Santanyí"
          description="Four modern villas on a quiet hill above Cala s'Almunia, ten minutes from the market town of Santanyí, with pine woods and the sea on every side."
          note="Your own house, not a hotel"
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/beautiful-aerial-view-cala-s-almunia-1600.webp",
              imageAlt: "Turquoise cove below pine woods and white houses"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/closeup-shot-growing-trees-field-sunlight-1600.webp",
              imageAlt: "Old olive trunks in a grove of long grass"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "We had the pool, the olive trees and the sea to ourselves. It never felt like a hotel.",
              name: "Clara Weiss",
              role: "Guest from Vienna"
            },
            {
              quote: "Breakfast on the terrace, a swim in the cove, dinner under the olives. We did nothing else.",
              name: "Tom and Anna Reed",
              role: "Guests from London"
            }
          ]}
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/santorini-garden-1600.webp"
          imageAlt="Linen sofa on a terrace with palms and bougainvillea above white houses"
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="The villas"
          title="Four modern villas in the olive hills, each with its own pool, terrace and view of the sea"
          description="White walls, local stone and timber, built low into the hill so every room opens onto the garden and the light."
        />
      </div>

      <div id="process" data-webild-section="ProcessRouteLine" data-webild-section-id="ProcessRouteLine-1" data-section="process">
        <ProcessRouteLine
          aside="From Solenne"
          items={[
            {
              title: "The cove",
              description: "5 min",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/aegean-cove-drone-1600.webp",
              imageAlt: "Clear blue cove between pine-covered rocks seen from above"
            },
            {
              title: "The harbour",
              description: "10 min",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/ibiza-coast-boats-1600.webp",
              imageAlt: "Boats anchored along a sunny rocky coast"
            },
            {
              title: "The salt pans",
              description: "20 min",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/konnos-bay-cape-1600.webp",
              imageAlt: "Turquoise bay below a pine-covered cape"
            },
            {
              title: "The coast path",
              description: "25 min",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/aegean-coast-path-drone-1600.webp",
              imageAlt: "Clear water along a rocky shore with pines, seen from above"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="The four villas"
          script="stay"
          items={[
            {
              name: "Olive Villa",
              price: "€690",
              period: "per night",
              description: "Two bedrooms in the olive grove, a plunge pool and a shaded dining terrace.",
              specs: [
                {
                  label: "Guests",
                  value: "4"
                },
                {
                  label: "Size",
                  value: "120 m2"
                },
                {
                  label: "Pool",
                  value: "8 m"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/potted-plant-bed-1600.webp",
              imageAlt: "Linen bed by a bright window with a potted olive",
              cta: {
                text: "Book this villa",
                href: "#footer"
              }
            },
            {
              name: "Pine Villa",
              price: "€840",
              period: "per night",
              description: "Three bedrooms under the pines, a long pool and a roof terrace for sunset.",
              specs: [
                {
                  label: "Guests",
                  value: "6"
                },
                {
                  label: "Size",
                  value: "180 m2"
                },
                {
                  label: "Pool",
                  value: "12 m"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/luxury-modern-spa-exterior-architecture-1600.webp",
              imageAlt: "White built-in sofa under a slatted pergola",
              cta: {
                text: "Book this villa",
                href: "#footer"
              }
            },
            {
              name: "Sea Villa",
              price: "€1,150",
              period: "per night",
              description: "Our largest villa, with a stone pool edge that looks straight down to the cove.",
              specs: [
                {
                  label: "Guests",
                  value: "8"
                },
                {
                  label: "Size",
                  value: "240 m2"
                },
                {
                  label: "Pool",
                  value: "16 m"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/outdoor-swimming-pool-with-umbrella-chair-1600.webp",
              imageAlt: "White daybed by a still pool against a stone wall",
              cta: {
                text: "Book this villa",
                href: "#footer"
              }
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="Mallorca"
          quote="We built low into the hill and kept every olive tree we found."
          credit="Marta Roig, architect of the villas"
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/woman-enjoying-book-while-traveling-1600.webp"
          imageAlt="Guest reading under a timber pergola on a white terrace"
          items={[
            {
              title: "The timber screens",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/trendy-modern-design-twolevel-apartment-with-1600.webp",
              imageAlt: "White render and timber louvres among palms"
            },
            {
              title: "The long table",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/arrangement-table-seats-new-year-s-1600.webp",
              imageAlt: "Dinner table set with candles under an olive tree"
            },
            {
              title: "Afternoon light",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/window-shadow-bedroom-wall-1600.webp",
              imageAlt: "Window shadows on a warm bedroom wall"
            },
            {
              title: "The olive terrace",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/seaside-hotel/olive-trees-1600.webp",
              imageAlt: "Olive branches against a sandstone wall"
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaPosterPhoto" data-webild-section-id="CtaPosterPhoto-1" data-section="cta" data-scene>
        <CtaPosterPhoto
          title="A villa of your own"
          script="Mallorca"
          description="Four villas, open April to October"
          imageSrc="https://storage.googleapis.com/webild/default/templates/seaside-hotel/umbrella-chair-around-swimming-pool-neary-1600.webp"
          imageAlt="Lounger by the pool steps against a sunlit wall"
          primaryButton={{
            text: "Book a villa",
            href: "#footer"
          }}
          secondaryButton={{
            text: "Call +34 971 64 20 18",
            href: "tel:+34971642018"
          }}
        />
      </div>
    </>
  );
}
