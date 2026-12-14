import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageEffects from "../components/PageEffects";
import OfflineInterestForm from "../components/OfflineInterestForm";

const DESCRIPTION =
  "OFFLINE is an independent network of people building interesting things on the internet. Starting in Nigeria. An initiative by Somehow Internet.";

export const metadata: Metadata = {
  title: "OFFLINE — The internet, in real life.",
  description: DESCRIPTION,
  alternates: { canonical: "/offline" },
  openGraph: {
    title: "OFFLINE — The internet, in real life.",
    description: DESCRIPTION,
    url: "https://somehowinternet.app/offline",
    siteName: "Somehow Internet",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OFFLINE — The internet, in real life.",
    description: DESCRIPTION,
  },
};

const PILLARS = [
  { name: "Community", text: "A curated network of people building, learning and sharing opportunities." },
  { name: "Gatherings", text: "Intimate physical experiences designed around meaningful conversations and relationships." },
  { name: "Build", text: "Collaborative sessions, product demonstrations, feedback and experiments." },
  { name: "Opportunities", text: "Introductions, ecosystem opportunities, partnerships and support for people building interesting things." },
];

export default function OfflinePage() {
  return (
    <>
      <PageEffects />
      <Navbar />
      <main>
        <section className="offline-page-hero" aria-labelledby="offline-title">
          <p className="offline-page-presents">Somehow Internet presents</p>
          <h1 className="offline-page-title offline-wordmark" id="offline-title">OFFLINE.</h1>
          <p className="offline-page-tagline">The internet, in real life.</p>
          <p className="offline-page-emphasis">
            Good people. Interesting ideas. Meaningful connections.
          </p>
          <p className="offline-page-body">
            An independent network for people building on the internet.
          </p>
          <div className="offline-badges">
            <span className="offline-badge">Starting in Nigeria</span>
            <span className="offline-badge">Founding community</span>
          </div>
        </section>

        <section className="offline-page-section" aria-labelledby="offline-about">
          <h2 className="offline-page-label" id="offline-about">About</h2>
          <p className="offline-page-body">
            The internet has brought us closer together, but meaningful
            relationships still matter.
          </p>
          <p className="offline-page-body">
            OFFLINE exists to bring founders, developers, creators and curious
            people together through intimate gatherings, collaborative experiences
            and a trusted community.
          </p>
          <p className="offline-page-body">
            We are starting small, with a carefully selected founding community in
            Nigeria.
          </p>
        </section>

        <section className="offline-page-section" aria-labelledby="offline-what">
          <h2 className="offline-page-label" id="offline-what">What we&rsquo;re building towards</h2>
          <ul className="offline-pillars">
            {PILLARS.map((p) => (
              <li key={p.name} className="offline-pillar">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
          <p className="offline-planned">
            These are the areas we&rsquo;re planning as the founding community comes
            together. OFFLINE / 001, our first gathering, is being planned; the date
            isn&rsquo;t set yet.
          </p>
        </section>

        <section className="offline-page-section" aria-labelledby="offline-who-h">
          <h2 className="offline-page-label" id="offline-who-h">Who it&rsquo;s for</h2>
          <p className="offline-who">
            Founders. Developers. Designers. Creators. Operators. Curious people
            building interesting things on the internet.
          </p>
        </section>

        <section className="offline-page-section" id="interest" aria-labelledby="offline-membership">
          <h2 className="offline-page-label" id="offline-membership">Membership</h2>
          <p className="offline-page-body">
            OFFLINE is intentionally small and invite-only during its founding phase.
          </p>
          <p className="offline-page-body">
            We value curiosity, contribution, integrity and a genuine willingness to
            support others.
          </p>
          <p className="offline-page-emphasis">Express interest</p>
          <OfflineInterestForm />
        </section>

        <section className="offline-page-section offline-page-footer-note">
          <p className="offline-page-by">
            OFFLINE is an independent initiative by{" "}
            <a href="/" className="offline-page-link">Somehow Internet</a>.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
