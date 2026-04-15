import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SCHAULT — Coming Soon | Premium Modular Footwear",
  description:
    "Schault is launching soon. Be the first to experience modular footwear with a patented snap-fit system. Join the waitlist.",
  keywords: [
    "Schault",
    "modular shoes",
    "premium footwear",
    "coming soon",
    "sneakers",
    "sustainable shoes",
  ],
  openGraph: {
    title: "SCHAULT — Coming Soon",
    description:
      "Crafted for Movement. Be the first to experience modular footwear.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SCHAULT — Coming Soon",
    description:
      "Crafted for Movement. Be the first to experience modular footwear.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="gradient-bg font-inter text-black/90 antialiased antialiased-text">
        {children}
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
