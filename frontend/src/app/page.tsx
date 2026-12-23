import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesAndContact } from "@/components/ServicesAndContact";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";
import { site, socialLinks } from "@/lib/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/icon-512.png`,
  email: site.email,
  sameAs: socialLinks.map((social) => social.href),
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ServicesAndContact />
      </main>
      <StickyCta />
      <Footer />
    </div>
  );
}
