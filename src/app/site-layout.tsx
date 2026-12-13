import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { pageUrl, type Locale, type Mode } from "@/lib/locale";
import { siteUrl } from "@/lib/site-url";

import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-georgian";
import "./globals.css";

export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#ffffff",
};

export function siteMetadata(locale: Locale): Metadata {
  return {
    metadataBase: siteUrl(),
    title: {
      template: "%s | saqmeze",
      default:
        locale === "ka"
          ? "saqmeze — ფრილანსერების პლატფორმა საქართველოში"
          : "saqmeze — Freelance services in Georgia",
    },
    description:
      locale === "ka"
        ? "იპოვე ქართველი ფრილანსერები შენი პროექტისთვის. შეარჩიე დიზაინის, პროგრამირების, მარკეტინგისა და სხვა სერვისები."
        : "Find freelancers in Georgia for design, development, marketing, photography and more. Explore services and choose the right fit for your project.",
    openGraph: {
      siteName: "saqmeze",
      locale: locale === "ka" ? "ka_GE" : "en_US",
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "saqmeze",
        },
      ],
    },
  };
}

export function homeMetadata(locale: Locale, mode: Mode): Metadata {
  const ka = pageUrl("ka", "home", mode);
  const en = pageUrl("en", "home", mode);
  const metadata: Metadata = {
    alternates: {
      canonical: pageUrl(locale, "home", mode),
      languages: { ka, en, "x-default": ka },
    },
  };
  if (mode === "work") {
    metadata.title =
      locale === "ka"
        ? "შესთავაზე სხვებს შენი სერვისი"
        : "Sell your freelance services in Georgia";
    metadata.description =
      locale === "ka"
        ? "განათავსე შენი სერვისი, განსაზღვრე ფასი და შესრულების ვადა და მიიღე შეკვეთები მთელი საქართველოდან."
        : "List your service, set your price and delivery time, and receive orders from clients across Georgia.";
  }
  return metadata;
}

export function SiteLayout({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Locale;
}) {
  return (
    <html lang={locale} className="antialiased">
      <body>{children}</body>
    </html>
  );
}
