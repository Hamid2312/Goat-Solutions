export type ServiceId =
  | "websites-and-software"
  | "ai-and-automation"
  | "design-and-branding"
  | "digital-marketing";

export interface ServiceItem {
  id: ServiceId;
  title: string;
  description: string;
  items: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "websites-and-software",
    title: "Websites and software",
    description:
      "Websites, online stores and custom systems built around how your business works.",
    items: [
      "Business websites and online stores",
      "Custom web apps and dashboards",
      "Connections between the tools you already use",
    ],
  },
  {
    id: "ai-and-automation",
    title: "AI and automation",
    description:
      "Let software answer the common questions and do the repeated work.",
    items: [
      "Chat assistants for customer questions",
      "Automatic order, invoice and follow-up messages",
      "AI features inside your website or app",
    ],
  },
  {
    id: "design-and-branding",
    title: "Design and branding",
    description: "A look people recognise and remember.",
    items: [
      "Logos and brand identity",
      "Website and app design",
      "Social media posts and ads",
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital marketing",
    description: "Help the right people find you and come back.",
    items: [
      "Social media management",
      "Facebook, Instagram and TikTok ads",
      "Search engine optimisation",
    ],
  },
];

export const CONTACT_SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "Something else",
];
