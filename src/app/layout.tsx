import type { Metadata, Viewport } from "next";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/400-italic.css";
import "@fontsource/geist/500-italic.css";
import "@fontsource/geist/600-italic.css";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.seo.url.includes("[") ? "http://localhost:3000" : site.seo.url),
  title: site.seo.title,
  description: site.seo.description,
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    images: site.seo.ogImage ? [{ url: site.seo.ogImage, width: 1200, height: 630 }] : [],
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0E0E0C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body suppressHydrationWarning style={{ ["--acc" as string]: site.accent }}>{children}</body>
    </html>
  );
}
