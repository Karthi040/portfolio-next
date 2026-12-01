import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { Providers } from "@/app/providers";
import { SiteShell } from "@/components/layout/site-shell";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"),
  title: {
    default: "Karthi Subramani — Web Developer & Frontend Developer",
    template: "%s | Karthi Subramani",
  },
  description:
    "Portfolio of Karthi Subramani, showcasing WordPress development, frontend implementation, responsive websites and creative digital projects.",
  applicationName: "Karthi Subramani Portfolio",
  authors: [{ name: "Karthi Subramani" }],
  creator: "Karthi Subramani",
  openGraph: {
    type: "website",
    title: "Karthi Subramani — Web Developer & Frontend Developer",
    description:
      "WordPress development, frontend implementation and creative digital experiences.",
    siteName: "Karthi Subramani Portfolio",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Karthi Subramani portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karthi Subramani — Web Developer & Frontend Developer",
    description:
      "WordPress development, frontend implementation and creative digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F5F0" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1226" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${manrope.variable}`}>
        <Providers><SiteShell>{children}</SiteShell></Providers>
      </body>
    </html>
  );
}
