import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import {
  SITE_DEFAULT_DESCRIPTION,
  SITE_DEFAULT_TITLE,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
} from "@/lib/seo";
import "./globals.css";

const jakarta = localFont({
  src: [
    { path: "./fonts/jakarta-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jakarta-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/jakarta-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/jakarta-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#101115",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_DEFAULT_TITLE,
    template: `%s | ${SITE_SHORT_NAME}`,
  },
  description: SITE_DEFAULT_DESCRIPTION,
  keywords: [
    "web development Australia",
    "custom web design Australia",
    "custom web applications",
    "hire web developers Australia",
    "outsourced web development",
    "mobile app development Australia",
    "CRM automation Australia",
    "SaaS development Australia",
    "web agency Brisbane",
    "web development Sydney",
    "web development Melbourne",
    "web development Perth",
    "web development Adelaide",
  ],
  authors: [{ name: SITE_NAME, url: "https://www.zonvoir.com/" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: SITE_URL,
    siteName: SITE_SHORT_NAME,
    title: SITE_DEFAULT_TITLE,
    description: SITE_DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/images/dashboard-mockup.webp",
        width: 1536,
        height: 1024,
        alt: "Zonvoir custom web development and dashboard software for Australian businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_DEFAULT_TITLE,
    description: SITE_DEFAULT_DESCRIPTION,
    creator: "@zonvoir",
    images: ["/images/dashboard-mockup.webp"],
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
