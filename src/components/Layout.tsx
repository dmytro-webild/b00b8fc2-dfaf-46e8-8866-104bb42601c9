import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";
import ButtonShift from "@/components/buttons/ButtonShift";
import { MessageCircle, Phone, MapPin } from "lucide-react";

export default function Layout() {
  const whatsappUrl = "https://wa.me/918420466636?text=Hello%20Md%20Shamim%20Aktar%2C%20I%20would%20like%20to%20enquire%20about%20booking%20Shamim%20Palace%20Banquet.";
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Shamim+Palace";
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
            text: "WhatsApp Call",
            href: whatsappUrl,
          }}
        />
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Floating Action Bar for Mobile & Desktop Quick Contact */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col sm:flex-row gap-2.5 items-end sm:items-center">
        <ButtonShift
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          icon={<MessageCircle className="w-4 h-4 fill-white shrink-0" />}
          text="WhatsApp Enquiry"
          className="bg-[#25D366] text-white hover:bg-[#20ba5a] shadow-lg h-10 px-4 text-xs font-medium"
          ariaLabel="WhatsApp Enquiry"
        />
        <ButtonShift
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          icon={<Phone className="w-4 h-4 shrink-0" />}
          text="Direct WhatsApp Call"
          className="bg-foreground text-background hover:opacity-90 border border-accent/40 shadow-lg h-10 px-4 text-xs font-medium"
          ariaLabel="Direct WhatsApp Call"
        />
        <ButtonShift
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          icon={<MapPin className="w-4 h-4 shrink-0" />}
          text="Google Maps"
          className="bg-accent text-accent-foreground hover:opacity-90 border border-foreground/10 shadow-lg h-10 px-4 text-xs font-medium"
          ariaLabel="Google Maps Directions"
        />
      </div>

      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Shamim Palace Banquet"
          phone="+91 84204 66636"
          email="shamimpalace22@gmail.com"
          address={[
            "22 Hossain Shah Road, Mominpore, Khidderpore",
            "Kolkata 700023, West Bengal, India",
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
