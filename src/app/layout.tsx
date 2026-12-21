import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/libream";
import { SiteShell } from "@/components/SiteShell";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://libream.com"
  ),
  title: {
    default: SITE_META.title,
    template: "%s | Libream",
  },
  description: SITE_META.description,
  verification: {
    google: "PLPLFvYVXRCksOa37HjTt5beUVt0kPN-Maxrb6dFAz0",
  },
  icons: {
    icon: SITE_META.iconSrc,
    apple: SITE_META.iconSrc,
  },
  openGraph: {
    title: SITE_META.title,
    description: SITE_META.description,
    siteName: SITE_META.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="bg-[#F9F6F0] font-sans text-[#1F1A17] antialiased selection:bg-[#C85332]/20 selection:text-[#1F1A17]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
