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
        <h2 className="offline-heading offline-wordmark" id="offline-h">
          OFFLINE
        </h2>
        <p className="offline-tagline">The internet, in real life.</p>
        <p className="offline-desc">
          An independent network of people building interesting things on the
          internet. Through curated communities, gatherings and shared
          experiences, we bring the internet together in real life.
        </p>

        <div className="offline-badges offline-note">
          <span className="offline-badge">Starting in Nigeria</span>
          <span className="offline-badge">Status: Founding community</span>
        </div>

        <div className="cta-btns">
          <a href="/offline#interest" className="btn btn-solid">
            Express interest →
          </a>
          <a href="/offline" className="btn btn-outline">
            About OFFLINE
          </a>
        </div>

        <p className="offline-by">An independent initiative by Somehow Internet</p>
      </div>
    </section>
  );
}
