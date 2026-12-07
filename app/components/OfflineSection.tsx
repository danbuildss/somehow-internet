import React from "react";

export default function OfflineSection() {
  return (
    <section className="section" id="offline" aria-labelledby="offline-h">
      <p
        className="eyebrow reveal"
        style={{ "--reveal-delay": "0s" } as React.CSSProperties}
      >
        05 / Offline
      </p>
      <div
        className="reveal"
        style={{ "--reveal-delay": "0.08s" } as React.CSSProperties}
      >
        <h2 className="offline-heading" id="offline-h">
          OFFLINE
        </h2>
        <p className="offline-tagline">The internet, in real life.</p>
        <p className="offline-desc">
          Curated gatherings for people building interesting things on the
          internet.
        </p>
        <p className="offline-desc">No panels. No pitches. No tickets.</p>

        <p className="offline-access">
          If you&rsquo;re shipping, you&rsquo;re in. Your GitHub is your entry.
        </p>
        <p className="offline-desc offline-note">
          We&rsquo;re still putting the first one together.{" "}
          <a
            href="https://t.me/somehowinternet"
            className="offline-inline-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join the Telegram
          </a>{" "}
          to hear first.
        </p>

        <a href="/offline" className="btn btn-outline">
          Learn about OFFLINE →
        </a>

        <p className="offline-by">by Somehow</p>
      </div>
    </section>
  );
}
