import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductSection from "./components/ProductSection";
import ExperimentsSection from "./components/ExperimentsSection";
import PhilosophySection from "./components/PhilosophySection";
import BusinessSection from "./components/BusinessSection";
import OfflineSection from "./components/OfflineSection";
import AboutSection from "./components/AboutSection";
import CreatorSection from "./components/CreatorSection";
import TelegramSection from "./components/TelegramSection";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import PageEffects from "./components/PageEffects";
import { products, experiments } from "./data/projects";

const SITE = "https://somehowinternet.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#org`,
      name: "Somehow Internet",
      url: SITE,
      logo: `${SITE}/icon.png`,
      description:
        "An independent internet company building software, developing relationships and exploring what's next for the internet.",
      sameAs: [
        "https://x.com/somehowinternet",
        "https://t.me/somehowinternet",
        "https://github.com/somehowinternet",
      ],
    },
    ...[...products, ...experiments]
      .filter((p) => p.site)
      .map((p) => ({
        "@type": "SoftwareApplication",
        name: p.name,
        description: `${p.tagline} ${p.description}`,
        url: p.site,
        applicationCategory: "DeveloperApplication",
        publisher: { "@id": `${SITE}/#org` },
      })),
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageEffects />
      <Navbar />
      <Hero />
      <ProductSection />
      <ExperimentsSection />
      <TelegramSection />
      <BusinessSection />
      <PhilosophySection />
      <OfflineSection />
      <AboutSection />
      <CreatorSection />
      <FinalCTA />
      <Footer />
    </>
  );
}
