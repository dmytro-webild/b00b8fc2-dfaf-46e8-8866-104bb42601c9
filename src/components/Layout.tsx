import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Shamim Palace Banquet"
          navItems={[
            { name: "About", href: "#about" },
            { name: "Halls & Packages", href: "#pricing" },
            { name: "Amenities", href: "#process" },
            { name: "Gallery", href: "#gallery" },
          ]}
          cta={{
            text: "Book Hall",
            href: "#pricing"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Shamim Palace Banquet"
          phone="+91 98300 12345"
          email="info@shamimpalacebanquet.com"
          address={[
            "22 Hossain Shah Road, Mominpore",
            "Opposite Cloud 9 Apartment, Shamim Palace",
            "Kolkata, West Bengal, India - 700023"
          ]}
          columns={[
            {
              title: "Venue",
              links: [
                {
                  text: "Grand Halls",
                  href: "#pricing"
                },
                {
                  text: "Amenities",
                  href: "#process"
                },
                {
                  text: "Gallery",
                  href: "#gallery"
                }
              ]
            },
            {
              title: "Location",
              links: [
                {
                  text: "Mominpore, Kolkata",
                  href: "#cta"
                },
                {
                  text: "22 Hossain Shah Rd",
                  href: "#cta"
                },
                {
                  text: "Opposite Cloud 9 Apt",
                  href: "#cta"
                }
              ]
            },
            {
              title: "Bookings",
              links: [
                {
                  text: "Wedding Hall",
                  href: "#pricing"
                },
                {
                  text: "Reception Events",
                  href: "#pricing"
                },
                {
                  text: "Contact & Visit",
                  href: "#footer"
                }
              ]
            }
          ]}
          legal="Shamim Palace Banquet © 2026. All rights reserved."
        />
      </footer>
    </div>
  );
}
