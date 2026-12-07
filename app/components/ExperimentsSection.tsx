import React from "react";
import ProjectRow from "./ProjectRow";
import { experiments } from "../data/projects";

export default function ExperimentsSection() {
  return (
    <section className="section" id="experiments" aria-labelledby="experiments-h">
      <p className="eyebrow reveal" style={{ "--reveal-delay": "0s" } as React.CSSProperties}>
        02 / Experiments
      </p>
      <h2
        className="section-h reveal"
        id="experiments-h"
        style={{ "--reveal-delay": "0.1s" } as React.CSSProperties}
      >
        Things we&apos;ve built.
      </h2>
      <p
        className="products-sub reveal"
        style={{ "--reveal-delay": "0.15s" } as React.CSSProperties}
      >
        Products, experiments and collaborations exploring what&apos;s possible on
        the internet.
      </p>

      <div className="product-list" role="list">
        {experiments.map((p) => (
          <ProjectRow key={p.name} p={p} small />
        ))}
      </div>

      <p className="experiments-note reveal">
        Built independently and in collaboration with others.
      </p>
    </section>
  );
}
