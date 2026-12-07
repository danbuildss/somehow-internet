import { TelegramIcon, EmailIcon } from "./Icons";
import React from "react";

export default function FinalCTA() {
  return (
    <section className="section" aria-label="Get in touch">
      <h2
        className="cta-h reveal"
        style={{ "--reveal-delay": "0s" } as React.CSSProperties}
      >
        Let&apos;s see what happens.
      </h2>
      <p
        className="cta-desc reveal"
        style={{ "--reveal-delay": "0.1s" } as React.CSSProperties}
      >
        Follow the products, experiments and lessons as we keep shipping.
      </p>
      <div
        className="cta-btns reveal"
        style={{ "--reveal-delay": "0.2s" } as React.CSSProperties}
        role="group"
      >
        <a href="#business" className="btn btn-solid">
          Work with us →
        </a>
        <a
          href="mailto:hello.danbuildss@gmail.com?subject=Product%20question"
          className="btn btn-outline"
        >
          <EmailIcon size={14} />
          Product questions
        </a>
        <a
          href="https://t.me/danbuildsss"
          className="btn btn-outline"
          target="_blank"
          rel="noopener noreferrer"
        >
          <TelegramIcon size={14} />
          Reach out on Telegram
        </a>
      </div>
    </section>
  );
}
