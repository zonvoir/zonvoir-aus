import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import {
  LuCircleCheck,
  LuCodeXml,
  LuFileText,
  LuHeadphones,
  LuLayers,
  LuLayoutPanelLeft,
  LuLink2,
  LuMapPin,
  LuPencil,
  LuRocket,
  LuSearch,
  LuShoppingCart,
  LuSmartphone,
  LuSparkles,
  LuUserPlus,
  LuUsers,
} from "react-icons/lu";

export const SITE_URLS = {
  home: "https://www.zonvoir.com/",
  privacy: "/privacy-policy",
  terms: "/term-condition",
  clutch: "https://clutch.co/profile/zonvoir-technologies?page=2",
  trustpilot: "https://www.trustpilot.com/review/zonvoir.com",
  email: "mailto:sales@zonvoir.com",
  emailLabel: "sales@zonvoir.com",
} as const;

export const NAV_ITEMS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our work" },
  { href: "#why", label: "Why Zonvoir" },
  { href: "#locations", label: "Service areas" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQs" },
] as const;

export const HERO_FEATURES = [
  "Custom Websites & Business Applications",
  "Dedicated Development Team",
  "Australian Business Hours Support",
  "3–6 Months of Agreed Bug-Fixing Support*",
] as const;

export const SERVICE_OPTIONS = [
  "Website design & development",
  "Custom web applications",
  "Web & mobile apps",
  "E-commerce",
  "SaaS development",
  "CRM & AI automation",
  "API integrations",
  "Dedicated developers",
  "Outsourced website development",
  "Ongoing support",
  "Help deciding",
] as const;

export const BUDGET_OPTIONS = [
  "Not Decided",
  "below $1,000",
  "$2,000 - $5,000",
  "$5,000 - $10,000",
  "$10,000 - $15,000",
  "$15,000 - $30,000",
  "$30,000 - $50,000",
  "$50,000 - $100,000",
] as const;

export const STATS: Array<{
  icon: IconType;
  value: string;
  label: string;
}> = [
  { icon: LuRocket, value: "10", label: "Years in development" },
  { icon: LuCircleCheck, value: "500", label: "Projects delivered" },
  { icon: LuUsers, value: "150", label: "Clients worldwide" },
  { icon: LuMapPin, value: "7", label: "Years serving Australia" },
];

export const SERVICES: Array<{
  icon: IconType;
  pickIndex: number;
  title: string;
  description: string;
}> = [
  {
    icon: LuLayoutPanelLeft,
    pickIndex: 1,
    title: "Website design & development",
    description:
      "Give customers a fast, mobile-friendly way to explore your services, request a quote or book a visit.",
  },
  {
    icon: LuCodeXml,
    pickIndex: 2,
    title: "Custom web applications",
    description:
      "Our custom web application developers build booking systems, operations dashboards and customer portals.",
  },
  {
    icon: LuSmartphone,
    pickIndex: 3,
    title: "Web & mobile apps",
    description:
      "Connect your field staff and office with web and mobile app development services for iOS and Android.",
  },
  {
    icon: LuShoppingCart,
    pickIndex: 4,
    title: "E-commerce",
    description:
      "Connect your online shop to inventory, payments and shipping so orders reach the right team.",
  },
  {
    icon: LuLayers,
    pickIndex: 5,
    title: "SaaS development",
    description:
      "Launch a first release with account management, subscriptions, permissions and reporting.",
  },
  {
    icon: LuSparkles,
    pickIndex: 6,
    title: "CRM & AI automation",
    description:
      "Capture leads from multiple sources and prepare follow-up emails for your sales team to review.",
  },
  {
    icon: LuLink2,
    pickIndex: 7,
    title: "API integrations",
    description:
      "Sync your CRM, accounting platform and payment tools so staff enter customer details once.",
  },
  {
    icon: LuUserPlus,
    pickIndex: 8,
    title: "Dedicated developers",
    description:
      "Hire web developers Australia-wide through our remote team in India. Choose Laravel, React, Vue.js or Node.js expertise.",
  },
];

export type PlanArtworkType = "fixed" | "dedicated" | "support";

export const OUTSOURCED_PLANS: Array<{
  artwork: PlanArtworkType;
  title: string;
  description: string;
  cta: string;
  pickIndex: number;
}> = [
  {
    artwork: "fixed",
    title: "Fixed-price project",
    description:
      "Agree on deliverables, milestones and pricing before design starts. Best for a clearly defined launch.",
    cta: "Request a quote",
    pickIndex: 9,
  },
  {
    artwork: "dedicated",
    title: "Dedicated developers",
    description:
      "Add developers to your own team. You set priorities and review work in your existing tools.",
    cta: "Discuss hiring",
    pickIndex: 8,
  },
  {
    artwork: "support",
    title: "Ongoing support",
    description:
      "Keep an existing platform running with regular releases, security updates and technical support.",
    cta: "Plan ongoing support",
    pickIndex: 10,
  },
];

export const CASE_STUDIES: Array<{
  id: string;
  tab: string;
  badge: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  durationTag: string;
  highlights: readonly string[];
  ctaTitle: string;
  ctaSubtitle: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  pickIndex: number;
}> = [
  {
    id: "aged-care",
    tab: "Aged Care",
    badge: "Healthcare & Aged Care",
    title: "Custom Aged Care Management Software",
    summary:
      "Simplify care management, workforce scheduling, care budgets, invoicing and provider operations with integrated platforms.",
    challenge:
      "Managing aged care services requires efficient coordination of client care plans, staff schedules, service budgets and administrative operations. Manual processes can lead to scheduling conflicts, billing errors and disconnected client information.",
    solution:
      "We developed a custom aged care management platform that centralises client management, care plan coordination, workforce scheduling, budget tracking and invoicing. The platform helps aged care providers streamline daily operations and manage care services more efficiently.",
    durationTag: "5 Years · Custom Software Development",
    highlights: [
      "Client Registration & Onboarding",
      "Care Plan Management",
      "Staff & Workforce Scheduling",
      "Care Budget & Expense Tracking",
      "Invoice & Reimbursement Management",
      "Client & Care Provider Portals",
    ],
    ctaTitle: "Looking for Custom Aged Care Software for Your Business?",
    ctaSubtitle:
      "Let’s build a tailored care management platform that simplifies your operations and supports your business growth.",
    image: "/images/case-studies/aged-care.webp",
    imageAlt: "Custom aged care management software illustration",
    imageWidth: 1024,
    imageHeight: 768,
    pickIndex: 2,
  },
  {
    id: "trade-services",
    tab: "Trade Services",
    badge: "Construction & Trades",
    title: "Custom Field Service Management Software",
    summary:
      "Streamline quotations, job scheduling, workforce management and field operations with connected business software.",
    challenge:
      "Construction and trade businesses often struggle with manual quote preparation, disconnected job information and inefficient field team coordination. Delayed estimates, missed customer follow-ups and complex scheduling can impact daily operations and business productivity.",
    solution:
      "We developed a custom field service management platform that streamlines the entire workflow, from quote generation and customer management to job scheduling and invoicing. With mobile access for field technicians and real-time job updates, businesses can manage projects and coordinate teams more efficiently.",
    durationTag: "Custom Software Development",
    highlights: [
      "Automated Quote Generation",
      "Job & Work Order Management",
      "Field Team Scheduling",
      "Customer Management & Notifications",
      "Invoice & Payment Management",
      "Mobile App for Field Technicians",
      "Job Tracking & Status Updates",
    ],
    ctaTitle: "Looking for Custom Field Service Management Software?",
    ctaSubtitle:
      "Streamline your quoting, scheduling and field operations with a tailored software solution designed for your construction or trade business.",
    image: "/images/case-studies/trade-services.webp",
    imageAlt: "Custom field service management software illustration",
    imageWidth: 1024,
    imageHeight: 768,
    pickIndex: 3,
  },
  {
    id: "solar-energy",
    tab: "Solar & Energy",
    badge: "Solar & Renewable Energy",
    title: "Custom Solar CRM & Installation Management Software",
    summary:
      "Automate lead management, solar proposals, sales pipelines and installation workflows to accelerate customer conversions.",
    challenge:
      "Solar businesses often face challenges managing customer enquiries, preparing solar proposals and coordinating installation teams. Disconnected sales processes, manual documentation and limited project visibility can slow down lead conversions and installation workflows.",
    solution:
      "We developed a custom solar CRM platform to manage the complete sales and installation workflow, from lead capture and proposal generation to installer scheduling and project tracking. The centralised system helps solar companies organise customer information, streamline sales operations and monitor installation progress.",
    durationTag: "Custom CRM Development",
    highlights: [
      "Solar Lead Capture & Management",
      "Automated Solar Proposal Generation",
      "Solar Installer Scheduling",
      "Customer Document Management",
      "Installation Status Tracking",
      "Sales & Performance Dashboards",
    ],
    ctaTitle: "Looking for Custom Solar CRM Software for Your Business?",
    ctaSubtitle:
      "Streamline solar sales, manage customer enquiries and coordinate installation workflows with a custom CRM solution designed for renewable energy businesses.",
    image: "/images/case-studies/solar-energy.webp",
    imageAlt: "Custom solar CRM and installation management illustration",
    imageWidth: 1024,
    imageHeight: 768,
    pickIndex: 6,
  },
  {
    id: "digital-marketing",
    tab: "Digital Marketing",
    badge: "Digital Marketing",
    title: "Custom Marketing Campaign & Lead Management Software",
    summary:
      "Centralise leads, automate campaigns, manage client relationships and integrate multiple marketing channels into one platform.",
    challenge:
      "Managing leads from multiple marketing channels can be challenging without a centralised system. Scattered customer data, disconnected campaign platforms and limited performance tracking make it difficult to monitor lead generation and measure marketing results.",
    solution:
      "We developed a centralised marketing CRM platform that brings leads from multiple channels into one system. It helps businesses manage customer enquiries, automate follow-ups, monitor campaign performance and access consolidated marketing reports through a unified dashboard.",
    durationTag: "Custom CRM Integration",
    highlights: [
      "Centralised Lead Management",
      "Multi-Channel Marketing Integrations",
      "Automated Lead Follow-Ups",
      "Marketing Campaign Performance Reports",
      "Centralised Client Dashboards",
      "Role-Based Access Management",
    ],
    ctaTitle: "Looking for Custom Marketing Automation Software?",
    ctaSubtitle:
      "Bring your marketing leads, campaigns and customer data together with a centralised solution designed to improve lead management and marketing performance.",
    image: "/images/case-studies/digital-marketing.webp",
    imageAlt: "Custom marketing campaign and lead management illustration",
    imageWidth: 1024,
    imageHeight: 768,
    pickIndex: 5,
  },
  {
    id: "saas-platform",
    tab: "SaaS Platform",
    badge: "SaaS & Technology",
    title: "SaaS Application Modernisation & Platform Upgrade",
    summary:
      "Build, scale and modernise SaaS platforms with multi-tenant architecture, AI integration and subscription management.",
    challenge:
      "An ageing SaaS application can become difficult to maintain, scale and enhance as business requirements evolve. Outdated modules, performance limitations and disconnected integrations can affect product reliability and operational efficiency.",
    solution:
      "We modernised the existing SaaS platform by assessing its codebase, upgrading key application modules and improving system performance. The solution also included API layer enhancements, billing integration and an improved admin console to support easier platform management and future growth.",
    durationTag: "SaaS Platform Modernisation",
    highlights: [
      "Existing Codebase Assessment",
      "Legacy Module Modernisation",
      "Application Performance Optimisation",
      "API Integration & Enhancements",
      "SaaS Billing Integration",
      "Centralised Admin Console",
    ],
    ctaTitle: "Looking to Modernise Your SaaS Application?",
    ctaSubtitle:
      "Upgrade your existing software with modern architecture, improved performance and scalable integrations designed to support your evolving business needs.",
    image: "/images/case-studies/saas-platform.webp",
    imageAlt: "SaaS application modernisation and upgrade illustration",
    imageWidth: 1024,
    imageHeight: 768,
    pickIndex: 5,
  },
  {
    id: "real-estate",
    tab: "Real Estate",
    badge: "Real Estate & Property",
    title: "Custom Property & Tenant Management Software",
    summary:
      "Manage property listings, enquiries, tenant relationships, maintenance requests and property operations efficiently.",
    challenge:
      "Property agencies and managers often handle scattered listing portals, manual tenant communications, spreadsheet-based maintenance logs and delayed follow-ups across growing property portfolios.",
    solution:
      "We develop tailored real estate and property management platforms that centralise property listings, buyer and tenant enquiries, lease coordination, maintenance requests and landlord visibility in one system.",
    durationTag: "Custom Property Platform",
    highlights: [
      "Property Listing Management",
      "Enquiry & Lead Capture",
      "Tenant & Landlord Portals",
      "Maintenance Request Tracking",
      "Inspection & Lease Workflows",
      "Automated Follow-Ups & Alerts",
    ],
    ctaTitle: "Looking for Custom Real Estate Software for Your Business?",
    ctaSubtitle:
      "Centralise listings, tenant relationships and maintenance workflows with a custom platform built for property operations.",
    image: "/images/case-studies/real-estate.webp",
    imageAlt: "Custom property and tenant management software illustration",
    imageWidth: 1024,
    imageHeight: 750,
    pickIndex: 2,
  },
  {
    id: "retail-wholesale",
    tab: "Retail & Wholesale",
    badge: "Retail & Wholesale",
    title: "Custom Inventory & Order Management Software",
    summary:
      "Streamline inventory management, order processing, supplier operations and sales reporting with connected systems.",
    challenge:
      "Retail and wholesale teams frequently face stock discrepancies, manual order entry across channels, disconnected supplier records and delayed visibility into product demand and margins.",
    solution:
      "We build connected inventory and order management systems that automate stock synchronisation, streamline order processing and supplier workflows, and deliver clear sales reporting across channels.",
    durationTag: "Custom Operations System",
    highlights: [
      "Real-Time Inventory Management",
      "Automated Order Processing",
      "Supplier & Purchase Operations",
      "Multi-Channel Stock Sync",
      "Wholesale Ordering Portals",
      "Sales & Margin Reporting",
    ],
    ctaTitle: "Looking for Custom Retail & Wholesale Software?",
    ctaSubtitle:
      "Connect inventory, orders, suppliers and reporting into one scalable system built around your retail or wholesale workflows.",
    image: "/images/case-studies/retail-wholesale.webp",
    imageAlt: "Custom inventory and order management software illustration",
    imageWidth: 1024,
    imageHeight: 768,
    pickIndex: 4,
  },
  {
    id: "logistics",
    tab: "Logistics",
    badge: "Logistics & Distribution",
    title: "Custom Dispatch & Delivery Tracking Software",
    summary:
      "Optimise dispatch management, shipment tracking, delivery scheduling and operational visibility with custom software.",
    challenge:
      "Distribution and transport businesses lose operational efficiency when dispatch allocation, driver schedules and shipment updates remain spread across spreadsheets and manual phone follow-ups.",
    solution:
      "We build custom dispatch and logistics software that streamlines job scheduling, live shipment tracking, proof-of-delivery updates and operational reporting for fleet and warehouse teams.",
    durationTag: "Custom Logistics Platform",
    highlights: [
      "Dispatch & Route Management",
      "Live Shipment Tracking",
      "Delivery Scheduling & Alerts",
      "Driver & Fleet Coordination",
      "Digital Proof of Delivery",
      "Operational Visibility Dashboards",
    ],
    ctaTitle: "Looking for Custom Logistics & Dispatch Software?",
    ctaSubtitle:
      "Optimise dispatch workflows, shipment visibility and delivery scheduling with software designed for distribution teams.",
    image: "/images/case-studies/logistics.webp",
    imageAlt: "Custom dispatch and delivery tracking software illustration",
    imageWidth: 1024,
    imageHeight: 768,
    pickIndex: 3,
  },
  {
    id: "professional-services",
    tab: "Professional Services",
    badge: "Professional Services",
    title: "Custom Client Portal & Workflow Automation Software",
    summary:
      "Automate client onboarding, document management, project workflows, invoicing and administrative processes.",
    challenge:
      "Advisory, consulting and service firms often spend excessive billable hours on manual client onboarding, scattered document approvals, inconsistent project handoffs and repetitive administrative billing.",
    solution:
      "We develop integrated client portals and workflow automation platforms that standardise client onboarding, centralise document management, track project workflows and streamline invoicing.",
    durationTag: "Custom Workflow Platform",
    highlights: [
      "Automated Client Onboarding",
      "Centralised Document Management",
      "Project & Task Workflows",
      "Client Collaboration Portals",
      "Automated Invoicing & Billing",
      "Approval & Compliance Tracking",
    ],
    ctaTitle: "Looking for Custom Software for Professional Services?",
    ctaSubtitle:
      "Reduce administrative overhead and streamline client onboarding, documents and billing with tailored workflow software.",
    image: "/images/case-studies/professional-services.webp",
    imageAlt: "Custom client portal and workflow automation illustration",
    imageWidth: 1024,
    imageHeight: 768,
    pickIndex: 1,
  },
];

export const WHY_POINTS: Array<{
  icon: IconType;
  title: string;
  description: string;
}> = [
  {
    icon: LuSearch,
    title: "Start with what works",
    description:
      "We review your existing software before recommending a rebuild. Sometimes a single integration solves the problem.",
  },
  {
    icon: LuFileText,
    title: "Know what you’re paying for",
    description:
      "Review scope, estimates and milestones together. Approve changes before extra work begins.",
  },
  {
    icon: LuHeadphones,
    title: "Plan beyond launch",
    description:
      "We agree on support before launch, including three to six months of bug fixes for existing features where agreed.",
  },
];

export const SERVICE_AREAS: Array<{
  id: string;
  city: string;
  headline: string;
  description: string;
}> = [
  {
    id: "sydney",
    city: "Sydney",
    headline: "A web development company Sydney businesses can work with remotely",
    description:
      "Connect your website to your CRM so each quote request reaches the right salesperson with the customer’s details attached.",
  },
  {
    id: "melbourne",
    city: "Melbourne",
    headline: "Custom web development Melbourne teams can build on",
    description:
      "Give customers a secure portal to check order status, download invoices and update their account details.",
  },
  {
    id: "brisbane",
    city: "Brisbane",
    headline: "A web agency Brisbane businesses can reach locally",
    description:
      "Our Brisbane branch is in Fortitude Valley. Our developers in India build websites, online shops and CRM integrations.",
  },
  {
    id: "perth",
    city: "Perth",
    headline:
      "Web design and development Perth teams can review in their own time zone",
    description:
      "Walk through your new website or booking system with us during Western Australian business hours.",
  },
  {
    id: "adelaide",
    city: "Adelaide",
    headline: "A web agency Adelaide businesses can partner with",
    description:
      "Looking for web design Adelaide customers can navigate easily? We put services, pricing and quote requests within easy reach on mobile.",
  },
  {
    id: "australia-wide",
    city: "Web Agency Australia",
    headline: "Remote support for regional businesses",
    description:
      "Work with our team from anywhere in Australia. Review working features by video, track milestones on a shared board and give feedback before launch.",
  },
];

export const MAP_PINS: Array<{
  city: string;
  cx: number;
  cy: number;
  label?: string;
  labelX?: number;
  labelY?: number;
  anchor?: "start" | "end";
  wide?: boolean;
}> = [
  { city: "australia-wide", cx: 264, cy: 203, wide: true },
  {
    city: "perth",
    cx: 52,
    cy: 302,
    label: "Perth",
    labelX: 68,
    labelY: 308,
    anchor: "start",
  },
  {
    city: "adelaide",
    cx: 319,
    cy: 341,
    label: "Adelaide",
    labelX: 303,
    labelY: 361,
    anchor: "end",
  },
  {
    city: "melbourne",
    cx: 394,
    cy: 379,
    label: "Melbourne",
    labelX: 378,
    labelY: 399,
    anchor: "end",
  },
  {
    city: "sydney",
    cx: 467,
    cy: 327,
    label: "Sydney",
    labelX: 451,
    labelY: 333,
    anchor: "end",
  },
  {
    city: "brisbane",
    cx: 489,
    cy: 243,
    label: "Brisbane",
    labelX: 473,
    labelY: 249,
    anchor: "end",
  },
];

export const PROCESS_STEPS: Array<{
  icon: IconType;
  title: string;
  description: string;
}> = [
  {
    icon: LuSearch,
    title: "Discovery",
    description: "Walk us through your customers, goals and current tools.",
  },
  {
    icon: LuPencil,
    title: "Design",
    description: "Try a prototype and approve the key screens.",
  },
  {
    icon: LuCodeXml,
    title: "Development",
    description: "Review working features at each milestone.",
  },
  {
    icon: LuRocket,
    title: "Testing & launch",
    description: "Check devices, forms and integrations before going live.",
  },
  {
    icon: LuHeadphones,
    title: "Support",
    description: "Review performance and plan future improvements.",
  },
];

export const TECHNOLOGIES = [
  "Laravel",
  "Vue.js",
  "React",
  "Node.js",
  "PHP",
  "Flutter",
] as const;

export const LEAD_REVIEW = {
  quote: "“They were very friendly and quick at resolving issues and bugs.”",
  author: "Project manager",
  meta: "Iraq · Clutch",
} as const;

export const REVIEWS = [
  {
    quote:
      "“I don’t think there’s anything their team can improve on; they’ve delivered what they promised, without any delays.”",
    author: "Hughes Network Systems",
    meta: "Head of HR",
  },
  {
    quote: "“They were always available to answer my queries.”",
    author: "ASAP Consulting",
    meta: "CEO",
  },
  {
    quote:
      "“Zonvoir promptly delivered a fresh new site for us and quickly handled any further edits prior to launch.”",
    author: "DSU Discovery",
    meta: "Director of Client Services",
  },
] as const;

export const FAQ_COLUMNS: Array<
  Array<{
    question: string;
    answer: string;
    defaultOpen?: boolean;
  }>
> = [
  [
    {
      question: "How much does a website cost?",
      answer:
        "Page count, design, integrations and content affect the price. Share your current URL or an outline of the project so we can estimate each part.",
      defaultOpen: true,
    },
    {
      question: "How long does development take?",
      answer:
        "A business website typically takes three to six weeks. We estimate larger applications after reviewing features, dependencies and your approval schedule.",
    },
    {
      question: "How do I choose a web design company in Australia?",
      answer:
        "Ask to see similar projects and find out who handles design, development and support. Compare what each estimate includes, especially data migration and ongoing costs.",
    },
    {
      question: "Can I hire web developers for my Australian business?",
      answer:
        "Yes. Tell us the skills, working hours and duration you need. We can discuss dedicated developers or a managed project team.",
    },
  ],
  [
    {
      question: "Where is your team based?",
      answer:
        "If you’re looking for a web agency in Australia, our branch is at 2 King St, Fortitude Valley, Queensland 4006. Development takes place in Lucknow, India.",
      defaultOpen: true,
    },
    {
      question: "Can you improve an existing website?",
      answer:
        "Yes. We can review the code, address slow pages and connect existing forms to a CRM without replacing the whole site.",
    },
    {
      question: "Who owns the code after launch?",
      answer:
        "We agree on handover and source code ownership before development. Third-party software and licensed assets remain subject to their own terms.",
    },
  ],
];

export const FOOTER_QUICK_LINKS = [
  { href: "#consult", label: "Book a free consultation" },
  { href: SITE_URLS.privacy, label: "Privacy policy" },
  { href: SITE_URLS.terms, label: "Terms & conditions" },
] as const;

export const SOCIAL_LINKS: Array<{
  href: string;
  label: string;
  icon: IconType;
}> = [
  {
    href: "https://www.linkedin.com/company/zonvoir-technologies/",
    label: "Zonvoir on LinkedIn",
    icon: FaLinkedinIn,
  },
  {
    href: "https://www.instagram.com/zonvoir/",
    label: "Zonvoir on Instagram",
    icon: FaInstagram,
  },
  {
    href: "https://www.facebook.com/people/Zonvoir-Technologies-Pvt-Ltd/61552626224863/",
    label: "Zonvoir on Facebook",
    icon: FaFacebookF,
  },
  {
    href: "https://twitter.com/zonvoir",
    label: "Zonvoir on X",
    icon: FaXTwitter,
  },
];
