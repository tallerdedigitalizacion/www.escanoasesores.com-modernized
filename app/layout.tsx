import type { Metadata } from "next";
import "./globals.css";
import { CookieBar, DemoRibbon, Footer, Header, WhatsAppButton } from "@/components/SiteChrome";
import { assetPath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Escaño Asesores",
  description:
    "Escaño Asesores, un aliado estratégico para tu empresa. Desde hace más de 40 años, asesoría contable y fiscal.",
  icons: {
    icon: assetPath("/icons/favicon.svg")
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <DemoRibbon />
        <Header />
        {children}
        <Footer />
        <CookieBar />
        <WhatsAppButton />
      </body>
    </html>
  );
}
