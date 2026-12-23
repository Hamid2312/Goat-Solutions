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
  // Hamid gives this link in his message. If he did not, leave it empty and hide the Facebook link.
  facebook: {
    label: "Goat Solutions",
    href: "https://www.facebook.com/share/1AdkB11TFF/",
  },
  // Web3Forms access key from Hamid's message. It is allowed to be public.
  formKey: "",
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
