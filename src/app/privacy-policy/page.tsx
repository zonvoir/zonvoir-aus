import type { Metadata } from "next";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/sections/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Zonvoir Technologies Pvt Ltd collects, uses, and safeguards the personal information you provide when using our website and services.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Zonvoir Technologies Pvt Ltd",
    description:
      "How Zonvoir Technologies Pvt Ltd collects, uses, and safeguards the personal information you provide when using our website and services.",
    url: "/privacy-policy",
    type: "website",
  },
};

const PRIVACY_SECTIONS: readonly LegalSection[] = [
  {
    id: "effective-date",
    title: "Effective Date",
    paragraphs: [
      "This policy has been in effect since January 1, 2017. We may update it periodically, and any changes will be posted here. We encourage you to review this policy regularly to stay informed about how we are protecting your information.",
    ],
  },
  {
    id: "what-we-collect",
    title: "What We Collect",
    subtitle:
      "We may collect the following information to better understand your needs and provide a superior service:",
    bullets: [
      "Name and Job Title — This helps us personalize your experience.",
      "Contact Information — This includes your email address for communication purposes.",
      "Demographic Information — Such as postcode, preferences, and interests, which helps us tailor our services.",
      "Other Information — This may include details from customer surveys or special offers.",
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    subtitle: "We collect your information for specific reasons, including:",
    bullets: [
      "Internal Record Keeping and Security — Ensuring that your data is protected.",
      "Analyzing Web Traffic — We use traffic log cookies to improve our website. This data is used for statistical analysis and helps us enhance your online experience.",
      "Tailoring the Website — We use your information to customize our website to your preferences, ensuring you get the most out of your visit.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    paragraphs: [
      "Cookies are small data files that allow websites to record your visits. They may contain information such as your username and password to recognize pages you have visited and improve future visits. Please note that cookies can only contain information you provide and do not access your hard drive or data from other sites. We don’t store credit card numbers in cookies. Most web browsers accept cookies automatically, but you can modify your settings to decline cookies.",
    ],
  },
  {
    id: "external-links",
    title: "Links to Other Websites",
    paragraphs: [
      "Our website may contain links to other websites. However, once you leave our site using these links, please be aware that we have no control over the protection and privacy of information you provide while visiting these sites. These sites are not governed by our privacy statement, so exercise caution and review the privacy policy of the website you visit.",
    ],
  },
  {
    id: "opting-out",
    title: "Opting Out",
    paragraphs: [
      "You can choose to restrict the collection or use of your personal information by looking for a box to indicate your preference when filling out a form on our website. If you have previously agreed to us using your personal information for direct marketing purposes and have changed your mind, please contact us at:",
    ],
    contact: true,
  },
  {
    id: "personal-information",
    title: "Your Personal Information",
    paragraphs: [
      "We will never sell, distribute, or lease your personal information to third parties without your permission, unless required by law. If you believe that any information we are holding on you is incorrect or incomplete, please contact us at your earliest convenience using the information provided above. We will promptly correct any inaccuracies.",
      "Your privacy is important to us, and we are committed to ensuring that your personal information is protected. We encourage you to review our privacy policy periodically to stay informed about how we are safeguarding your information.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      badge="Legal"
      title="Privacy"
      highlight="Policy"
      intro="Welcome to Zonvoir Technologies Pvt Ltd’s privacy policy. Your privacy is paramount to us, and we are committed to protecting your personal information. This policy outlines how we collect, use, and safeguard the information you provide when using our website and services."
      meta="Effective since January 1, 2017 · Zonvoir Technologies Pvt Ltd"
      sections={PRIVACY_SECTIONS}
    />
  );
}
