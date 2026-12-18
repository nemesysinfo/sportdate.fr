import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sportdate.fr"),
  title: "SPORTDATE.fr — Le sport nous rassemble. La rencontre nous rapproche.",
  description:
    "La communauté multisport des sportifs majeurs et célibataires, licenciés ou non : partenaires de pratique, amis et, si vous le souhaitez, rencontre amoureuse. Préinscrivez-vous.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SPORTDATE.fr — Le sport nous rassemble. La rencontre nous rapproche.",
    description:
      "La communauté multisport des sportifs majeurs et célibataires, licenciés ou non. Tous les sports. Tous les niveaux. De vraies rencontres.",
    url: "/",
    siteName: "SPORTDATE.fr",
    locale: "fr_FR",
    type: "website",
  },
  twitter: { card: "summary_large_image", site: "@sportdatefr" },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = { themeColor: "#0b2a63" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
