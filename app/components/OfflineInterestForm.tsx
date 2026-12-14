"use client";
import React, { useState } from "react";

const ENDPOINT = "https://formspree.io/f/mgavyqzz";

export default function OfflineInterestForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="biz-success" role="status">
        Thank you. We read every note personally and will reach out if it&rsquo;s a
        fit for the founding community.
      </p>
    );
  }

  return (
    <form className="biz-form" onSubmit={handleSubmit} aria-describedby="offline-form-note">
      <input type="hidden" name="_subject" value="OFFLINE — expression of interest" />
      <input type="hidden" name="form" value="offline-interest" />
      {/* Honeypot: real people never see or fill this. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="visually-hidden" aria-hidden="true" />

      <div className="biz-field">
        <label className="biz-label" htmlFor="off-name">Full name</label>
        <input id="off-name" className="biz-input" name="name" autoComplete="name" required />
      </div>
      <div className="biz-field">
        <label className="biz-label" htmlFor="off-email">Email address</label>
        <input id="off-email" className="biz-input" type="email" name="email" autoComplete="email" required />
      </div>
      <div className="biz-field">
        <label className="biz-label" htmlFor="off-city">City and country</label>
        <input id="off-city" className="biz-input" name="location" placeholder="City, country" required />
      </div>
      <div className="biz-field">
        <label className="biz-label" htmlFor="off-profile">
          X, LinkedIn or GitHub profile <span className="biz-optional">(optional)</span>
        </label>
        <input id="off-profile" className="biz-input" name="profile" placeholder="Link or @handle" />
      </div>
      <div className="biz-field">
        <label className="biz-label" htmlFor="off-building">What are you currently building or working on?</label>
        <textarea id="off-building" className="biz-textarea" name="building" rows={4} required />
      </div>
      <div className="biz-field">
        <label className="biz-label" htmlFor="off-why">Why are you interested in OFFLINE?</label>
        <textarea id="off-why" className="biz-textarea" name="why" rows={4} required />
      </div>

      <button type="submit" className="btn btn-solid biz-submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Express interest →"}
      </button>
      <p className="offline-form-note" id="offline-form-note">
        OFFLINE is invite-only while we form the founding community. Sending this
        doesn&rsquo;t grant access; we&rsquo;ll be in touch personally.
      </p>
      {status === "error" && (
        <p className="biz-error" role="alert">
          Something went wrong. Email us at hello.danbuildss@gmail.com
        </p>
      )}
    </form>
  );
}
