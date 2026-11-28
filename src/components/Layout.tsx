import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";
import { MessageCircle, Phone, MapPin } from "lucide-react";

export default function Layout() {
  const whatsappUrl = "https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue.";
  const mapsUrl = "https://maps.google.com/?q=22+Hossain+Shah+Road,+Mominpore,+Kolkata,+West+Bengal+700023";
  const phoneUrl = "tel:+918420466636";

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Shamim Palace Banquet"
          navItems={[
            { name: "Home", href: "#hero" },
            { name: "About Us", href: "#about" },
            { name: "Our Venue", href: "#venue" },
            { name: "Three Floors", href: "#three-floors" },
            { name: "Food Court", href: "#food-court" },
            { name: "Facilities", href: "#facilities" },
            { name: "Events", href: "#events" },
            { name: "Gallery", href: "#gallery" },
            { name: "Contact Us", href: "#contact" },
          ]}
          cta={{
            text: "Book Enquiry",
            href: "#enquiry",
          }}
        />
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Floating Action Bar for Mobile & Desktop Quick Contact */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col sm:flex-row gap-2.5 items-end sm:items-center">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20ba5a] transition-transform duration-300 hover:scale-105 text-xs font-medium tracking-wide uppercase"
          aria-label="WhatsApp Enquiry"
        >
          <MessageCircle className="w-4 h-4 fill-white" />
          <span>WhatsApp Enquiry</span>
        </a>
        <a
          href={phoneUrl}
          className="flex items-center gap-2 px-4 py-2.5 bg-foreground text-background rounded-full shadow-lg hover:opacity-90 transition-transform duration-300 hover:scale-105 text-xs font-medium tracking-wide uppercase border border-accent/40"
          aria-label="Call Now"
        >
          <Phone className="w-4 h-4" />
          <span>Call Now</span>
        </a>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 bg-accent text-accent-foreground rounded-full shadow-lg hover:opacity-90 transition-transform duration-300 hover:scale-105 text-xs font-medium tracking-wide uppercase border border-foreground/10"
          aria-label="Google Maps Directions"
        >
          <MapPin className="w-4 h-4" />
          <span>Google Maps</span>
        </a>
      </div>

      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Shamim Palace Banquet"
          phone="+91 84204 66636"
          email="enquiry@shamimpalacebanquet.com"
          address={[
            "22 Hossain Shah Road, Mominpore",
            "Kolkata, West Bengal, India - 700023",
            "Owner: Md Shamim Aktar",
          ]}
          columns={[
            {
              title: "Quick Links",
              links: [
                { text: "About Us", href: "#about" },
                { text: "Our Venue", href: "#venue" },
                { text: "Facilities", href: "#facilities" },
                { text: "Events", href: "#events" },
              ],
            },
            {
              title: "Explore",
              links: [
                { text: "Photo Gallery", href: "#gallery" },
                { text: "Booking Form", href: "#enquiry" },
                { text: "Location & Directions", href: "#contact" },
              ],
            },
            {
              title: "Contact & Location",
              links: [
                { text: "Call Us: +91 84204 66636", href: phoneUrl },
                { text: "WhatsApp Enquiry", href: whatsappUrl },
                { text: "Get Google Maps Route", href: mapsUrl },
              ],
            },
          ]}
          legal="Shamim Palace Banquet © 2026. Owned & Managed by Md Shamim Aktar. All rights reserved."
        />
      </footer>
    </div>
  );
}
