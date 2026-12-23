export const site = {
  name: "Goat Solutions",
  url: "https://goat-solutions.vercel.app",
  email: "goatsolutions26@gmail.com",
  instagram: {
    label: "@goat_solutions",
    href: "https://www.instagram.com/goat_solutions",
  },
  tiktok: {
    label: "@goat_solutions",
    href: "https://www.tiktok.com/@goat_solutions",
  },
  facebook: {
    label: "Goat Solutions",
    href: "https://www.facebook.com/share/1AdkB11TFF/",
  },
  // Free key from web3forms.com (they email it to you). Safe to be public.
  // While empty, the contact form opens the visitor's email app instead.
  formKey: "",
  // Optional WhatsApp number: digits only, with country code. Empty hides the button.
  whatsapp: "",
};

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why us" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export const socialLinks = [
  { key: "instagram", name: "Instagram", ...site.instagram },
  { key: "tiktok", name: "TikTok", ...site.tiktok },
  ...(site.facebook.href
    ? [{ key: "facebook", name: "Facebook", ...site.facebook }]
    : []),
];
