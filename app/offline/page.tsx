import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageEffects from "../components/PageEffects";

export const metadata: Metadata = {
  title: "OFFLINE — Somehow Internet",
  description:
    "Curated real-life gatherings for people building interesting things on the internet. By Somehow Internet.",
  alternates: { canonical: "/offline" },
};

export default function OfflinePage() {
  return (
    <>
      <PageEffects />
      <Navbar />
      <main>
        <section className="offline-page-hero">
          <p className="offline-page-presents">Somehow presents</p>
          <h1 className="offline-page-title">OFFLINE</h1>
          <p className="offline-page-tagline">The internet, in real life.</p>
        </section>

        <section className="offline-page-section">
          <p className="offline-page-body">
            We spend enough time meeting each other through screens.
          </p>
          <p className="offline-page-body">
            OFFLINE brings a small group of people building things into the same
            room — to meet, show what they&rsquo;re working on and have
            conversations that probably wouldn&rsquo;t happen online.
          </p>
          <p className="offline-page-emphasis">
            No panels. No pitches. No tickets.
          </p>
          <p className="offline-page-body">Bring what you&rsquo;re working on.</p>
        </section>

        <div className="offline-page-rule" role="separator" />

        <section className="offline-page-section">
          <p className="offline-page-label">Entry</p>
          <p className="offline-page-body">OFFLINE is free. No applications.</p>
          <p className="offline-page-access">
            If you&rsquo;re shipping, you&rsquo;re in. Your GitHub is your entry.
          </p>
          <p className="offline-page-body">
            We&rsquo;re still putting the first one together.{" "}
            <a
              href="https://t.me/somehowinternet"
              className="offline-page-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join the Telegram
            </a>{" "}
            to hear first.
          </p>
        </section>

        <div className="offline-page-rule" role="separator" />

        <section className="offline-page-section offline-page-footer-note">
          <p className="offline-page-by">
            OFFLINE is an IRL gathering by{" "}
            <a href="/" className="offline-page-link">Somehow Internet</a>.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
