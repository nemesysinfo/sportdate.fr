import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://sportdate.fr"),
  title: "SPORTDATE.fr — Le sport nous rassemble. La rencontre nous rapproche.",
  description:
    "La communauté multisport des sportifs majeurs et célibataires, licenciés ou non : partenaires de pratique, amis et, si vous le souhaitez, rencontre amoureuse. Préinscrivez-vous.",
  openGraph: {
    title: "SPORTDATE.fr",
    description: "Le sport nous rassemble. La rencontre nous rapproche.",
    images: ["/logo.webp"],
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0b2a63" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
