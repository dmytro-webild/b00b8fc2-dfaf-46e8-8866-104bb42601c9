import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Villa Solenne"
          cta={{
            text: "Book a BANQUET",
            href: "#footer"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Villa Solenne"
          phone="+34 971 64 20 18"
          email="stay@villasolenne.com"
          address={[
            "Camí de s'Almunia 7",
            "07650 Santanyí, Mallorca"
          ]}
          columns={[
            {
              title: "Stay",
              links: [
                {
                  text: "Villas",
                  href: "#pricing"
                },
                {
                  text: "Getting here",
                  href: "#process"
                },
                {
                  text: "The island",
                  href: "#gallery"
                }
              ]
            },
            {
              title: "Visit",
              links: [
                {
                  text: "Getting here",
                  href: "#process"
                },
                {
                  text: "Gift cards",
                  href: "#footer"
                },
                {
                  text: "Private events",
                  href: "#footer"
                }
              ]
            },
            {
              title: "Follow",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Newsletter",
                  href: "#"
                }
              ]
            }
          ]}
          legal="Villa Solenne 2026. All rights reserved."
        />
      </footer>
    </div>
  );
}
