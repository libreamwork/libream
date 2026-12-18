import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/libream";
import { SiteShell } from "@/components/SiteShell";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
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
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} dark`}
    >
      <body className="bg-[#060911] text-[#F8FAFC] antialiased selection:bg-cyan-500/30">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
