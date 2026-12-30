import type { Metadata } from "next";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/sections/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing software, hosting, and website services provided by Zonvoir Technologies Pvt Ltd.",
  alternates: {
    canonical: "/term-condition",
  },
  openGraph: {
    title: "Terms & Conditions | Zonvoir Technologies Pvt Ltd",
    description:
      "Terms and conditions governing software, hosting, and website services provided by Zonvoir Technologies Pvt Ltd.",
    url: "/term-condition",
    type: "website",
  },
};

const TERMS_SECTIONS: readonly LegalSection[] = [
  {
    id: "account-setup",
    title: "Account Setup, Verification, and Refund Policy",
    paragraphs: [
      "Zonvoir Technologies will set up your account after receiving payment. It is your responsibility to provide us with an email address that is not the domain(s) you are signing up under. All orders are verified before activation to get rid of orders made with the intention of scams. We do not issue refunds on such orders. Providing false contact information of any kind may result in the termination of the contract. Verbal abuse of any of our staff is not acceptable and could lead to denial of service or account termination.",
    ],
  },
  {
    id: "usage-policy",
    title: "Usage Policy and Responsibilities",
    paragraphs: [
      "All services provided by us may only be used for lawful purposes. This includes, but is not limited to, copyrighted material—material we judge to be threatening or obscene. At Zonvoir Technologies, we take a zero-tolerance stance against the sending of unsolicited e-mail, bulk emailing, and spam. “Safe lists” and “double optin” will be treated as spam. Any user who sends out spam will have their account terminated without notice.",
      "Zonvoir Technologies reserves the right to require changes or disable, as necessary, any website, account, database, or other component that does not comply with this policy, at its sole discretion. We also reserve the right to make any such modifications in an emergency at our sole discretion. We reserve the right to charge the holder of the account used to send any unsolicited e-mail a clean-up fee. This cost of the clean-up fee is left entirely to the discretion of Zonvoir Technologies.",
      "Your use of the service is at your sole risk. We are not responsible for files and data residing on your account. You agree to take full responsibility for files and data transferred and to maintain all appropriate backups of files and data stored on our servers.",
    ],
  },
  {
    id: "termination-bandwidth",
    title: "Account Termination, Payment, and Bandwidth Allocation",
    paragraphs: [
      "We reserve the right to cancel the account at any time. All payments to Zonvoir Technologies are nonrefundable. This includes any setup fees and periodic fees regardless of usage.",
      "You are allocated a monthly bandwidth allowance. This allowance varies depending on the hosting package you purchase. Should your account pass the allocated amount we reserve the right to suspend the account until the start of the next allocation, suspend the account until more bandwidth is purchased at an additional fee, suspend the account until you upgrade to a higher level of package, terminate the account and/or charge you an additional fee for the overages. Unused transfer in one month cannot be carried over to the next month.",
    ],
  },
  {
    id: "reseller-support",
    title: "Reseller Responsibilities and Support Policy",
    paragraphs: [
      "Resellers are responsible for supporting their clients. Zonvoir Technologies does not provide support to our reseller’s clients. If a reseller’s client contacts us, we reserve the right to place the client’s account on hold until the reseller can assume responsibility for their client. All support requests must be made by the reseller on their clients’ behalf for security purposes.",
      "Resellers are also responsible for all content stored or transmitted under their reseller account and the actions of their clients. Zonvoir Technologies will hold any reseller responsible for any of their clients’ actions that violate the law or the terms of service. We do not offer a money-back guarantee. All payments to Zonvoir Technologies are nonrefundable. This includes setup fees and periodic fees, regardless of usage.",
    ],
  },
  {
    id: "price-stability",
    title: "Price Stability and Resource Allocation",
    paragraphs: [
      "It is important to note that the amount you pay for hosting will never increase from the date of purchase. We reserve the right to change prices listed on our site and the right to increase the amount of resources given to plans at any time.",
    ],
  },
  {
    id: "indemnification",
    title: "Indemnification and Limitation of Liability",
    paragraphs: [
      "Customer agrees that it shall defend, indemnify, save, and hold us harmless from any and all demands, liabilities, losses, costs, and claims, including reasonable attorney’s fees asserted against us, its agents, its customers, officers, and employees, that may arise or result from any service provided or performed or agreed to be performed or any product sold by customer, its agents, employees, or assigns. The customer agrees to defend, indemnify, and hold harmless any liabilities arising out of:",
    ],
    bullets: [
      "Any injury to person or property caused by any products sold or otherwise distributed in connection with us.",
      "Any material supplied by the customer infringing or allegedly infringing on the proprietary rights of a third party.",
      "Copyright infringement.",
      "Any defective products sold to customers from the Zonvoir Technology server.",
    ],
  },
  {
    id: "service-limitations",
    title: "Transparency and Service Limitations",
    paragraphs: [
      "Zonvoir Technologies deeply values your business and the trust you place in our services. However, it’s important to understand that, like any technology provider, we have limitations.",
      "Regrettably, we cannot accept responsibility for any potential damages that your business might incur. We want to be transparent about our services and emphasise that we do not make any warranties, either expressed or implied, regarding the services we provide. This includes disclaiming warranties of merchantability and fitness for a particular purpose.",
      "While we are committed to delivering quality services, it’s essential to acknowledge these inherent boundaries. We appreciate your understanding and continued partnership.",
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <LegalPageLayout
      badge="Legal"
      title="Terms &"
      highlight="Conditions"
      intro="Prior to using any software or services from Zonvoir Technologies, it is essential to review and understand the following terms and conditions. By proceeding with your purchase or use, you acknowledge that you have read, comprehended, and agreed to abide by these terms and conditions."
      meta="Applies to all website & software services · Zonvoir Technologies Pvt Ltd"
      sections={TERMS_SECTIONS}
    />
  );
}
