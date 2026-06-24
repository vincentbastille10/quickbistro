import type { Metadata } from "next";
import "./globals.css";
import { seo } from "@/lib/content";

// Tolerant base URL: a bad/empty canonicalUrl (e.g. written by an LLM) must never
// break the build — fall back to localhost instead of throwing on `new URL`.
function resolveBase(url: string): URL {
  try {
    return new URL(url);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export const metadata: Metadata = {
  metadataBase: resolveBase(seo.canonicalUrl),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  openGraph: {
    title: seo.ogTitle,
    description: seo.ogDescription,
    images: seo.ogImage ? [seo.ogImage] : [],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
