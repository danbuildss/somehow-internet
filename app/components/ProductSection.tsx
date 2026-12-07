import React from "react";
import ProjectRow from "./ProjectRow";
import { products } from "../data/projects";

export default function ProductSection() {
  return (
    <section className="section" id="products" aria-labelledby="products-h">
      <p className="eyebrow reveal" style={{ "--reveal-delay": "0s" } as React.CSSProperties}>
        01 / Products
      </p>
      <h2
        className="section-h reveal"
        id="products-h"
        style={{ "--reveal-delay": "0.1s" } as React.CSSProperties}
      >
        What we&apos;re working on
      </h2>

      <div className="product-list" role="list">
        {products.map((p) => (
          <ProjectRow key={p.name} p={p} />
        ))}
      </div>
    </section>
  );
}
