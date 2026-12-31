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
    "free consultation Australia",
    "book a free consultation",
    "software development consultation",
    "custom software development Australia",
    "custom CRM development",
    "AI business automation Australia",
    "business automation solutions",
    "SaaS product development",
    "mobile app development Australia",
    "legacy software modernisation",
    "CRM solutions Australia",
    "software development company Australia",
    "business process automation",
    "AI automation services",
    "IT consulting Australia",
    "custom business software",
    "digital transformation Australia",
    "software development services",
    "Zonvoir Australia",
    "Zonvoir Technologies",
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
  // Google Site Verification meta tag (Search console)
  verification: {
    google: "ikYERbHhRmGthvoVFKOHRTbdC2VEI3Oh4VE9Pr1nDHQ",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={jakarta.variable}>
      <head>
        {/* Google Tag Manager (GTM-5HW2MKF7) */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5HW2MKF7"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());",
          }}
        />

        {/* Google Analitics (GTM-W5364W9M) */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W5364W9M"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
