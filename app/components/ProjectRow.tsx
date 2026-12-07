import Image from "next/image";
import type { Project } from "../data/projects";

const linkProps = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function ProjectRow({ p, small = false }: { p: Project; small?: boolean }) {
  const links = [
    p.site && { label: "Site", href: p.site },
    p.source && { label: "Source", href: p.source },
    p.x && { label: "X", href: p.x },
  ].filter(Boolean) as { label: string; href: string }[];

  const name = (
    <>
      <Image src={p.logo} alt="" width={160} height={160} className="p-logo" />
      <span>{p.name}</span>
    </>
  );

  return (
    <div className={`product-row reveal${small ? " product-row-small" : ""}`} role="listitem">
      {p.site ? (
        <a href={p.site} className="p-name" {...linkProps} aria-label={`${p.name}, visit site`}>
          {name}
        </a>
      ) : (
        <span className="p-name">{name}</span>
      )}

      <span className="p-body">
        <span className="p-tagline">{p.tagline}</span>
        <span className="p-desc">{p.description}</span>
        <span className="p-type">{p.category}</span>
        {p.collaborators && p.collaborators.length > 0 && (
          <span className="p-credit">
            Built with{" "}
            {p.collaborators.map((c, i) => (
              <span key={c.name}>
                {i > 0 && (i === p.collaborators!.length - 1 ? " and " : ", ")}
                {c.url ? <a href={c.url} {...linkProps}>{c.name}</a> : c.name}
              </span>
            ))}
          </span>
        )}
      </span>

      <span className="p-meta">
        <span className={`p-status${p.status === "Live" ? "" : " dim"}`}>{p.status}</span>
        {links.length > 0 && (
          <span className="p-links">
            {links.map((l) => (
              <a key={l.label} href={l.href} {...linkProps} aria-label={`${p.name} ${l.label}`}>
                {l.label} ↗
              </a>
            ))}
          </span>
        )}
      </span>
    </div>
  );
}
