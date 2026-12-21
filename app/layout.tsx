
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.nsicon2026.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "NSICON 2026 | Official Certificate Download Portal",
    template: "%s | NSICON 2026",
  },

  description:
    "Official NSICON 2026 certificate download portal. Access and download your Poster Presentation, Paper Presentation, and GMC certificates for the 75th Annual Conference of NSICON, held in Ahmedabad, Gujarat, from 9–13 December 2026.",

  applicationName: "NSICON 2026 Certificate Portal",

  keywords: [
    "NSICON 2026",
    "NSICON 2026 certificates",
    "NSICON certificate download",
    "NSICON 2026 certificate download",
    "NSICON Ahmedabad 2026",
    "75th Annual Conference NSICON",
    "NSICON poster presentation certificate",
    "NSICON paper presentation certificate",
    "NSICON GMC certificate",
    "medical conference certificates India",
    "official NSICON certificate portal",
    "NSICON 2026 Ahmedabad Gujarat",
  ],

  authors: [
    {
      name: "NSICON 2026 Organizing Committee",
    },
  ],

  creator: "NSICON 2026 Organizing Committee",
  publisher: "NSICON 2026",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "NSICON 2026",
    title: "NSICON 2026 | Official Certificate Download Portal",
    description:
      "Official portal to access and download NSICON 2026 Poster Presentation, Paper Presentation, and GMC certificates.",
    images: [
      {
        url: "https://www.nsicon2026.com/assets/images/banner-2.jpg",
        width: 1200,
        height: 630,
        alt: "NSICON 2026 - 75th Annual Conference",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NSICON 2026 | Certificate Download Portal",
    description:
      "Official NSICON 2026 certificate download portal. Access your conference certificates online.",
    images: ["/assets/images/banner-2.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "Medical Conference",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
