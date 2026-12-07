export type ProjectStatus =
  | "Live"
  | "Private beta"
  | "In development"
  | "Experiment"
  | "Archived";

export interface Project {
  name: string;
  logo: string;
  category: string;
  status: ProjectStatus;
  tagline: string;
  description: string;
  site?: string;
  source?: string;
  x?: string;
  // Credit people outside Somehow who built it with us; omit when built by Somehow alone.
  collaborators?: { name: string; url?: string }[];
}

// Descriptions follow each project's own repository and website.
export const products: Project[] = [
  {
    name: "keldrin",
    logo: "/logos/keldrin.png",
    category: "Tokenized equities",
    status: "Live",
    tagline: "Intelligence for programmable equities.",
    description:
      "The verified record for tokenized stocks on Base, built for developers, applications and AI agents.",
    site: "https://usekeldrin.co",
    source: "https://github.com/danbuildss/Keldrin",
    x: "https://x.com/usekeldrin",
  },
  {
    name: "breakra",
    logo: "/logos/breakra.png",
    category: "API contract safety",
    status: "Live",
    tagline: "API contract safety for developers and AI agents.",
    description: "Catches breaking API changes before they ship.",
    site: "https://breakra.dev",
    source: "https://github.com/danbuildss/breakra",
  },
  {
    name: "cortx",
    logo: "/logos/cortx.png",
    category: "x402 infrastructure",
    status: "Live",
    tagline: "Reliability infrastructure for x402 endpoints.",
    description:
      "Continuously verifies payment, delivery and schema for x402 services, so builders catch issues before their users do.",
    site: "https://www.usecortx.dev",
    source: "https://github.com/danbuildss/cortx",
  },
  {
    name: "luca",
    logo: "/logos/luca.png",
    category: "Onchain finance",
    status: "Private beta",
    tagline: "Your financial employee onchain.",
    description: "An open-source, read-only bookkeeper for Base. Talk to your books.",
    site: "https://www.askluca.xyz",
    source: "https://github.com/danbuildss/luca",
  },
];

export const experiments: Project[] = [
  {
    name: "rightroom",
    logo: "/logos/rightroom.png",
    category: "Partnership discovery",
    status: "Experiment",
    tagline: "Get in the right room.",
    description: "Partnership intelligence for founders.",
    site: "https://getrightroom.co",
    source: "https://github.com/danbuildss/rightroom",
  },
  {
    name: "musecourt",
    logo: "/logos/musecourt.png",
    category: "Agent infrastructure",
    status: "Experiment",
    tagline: "A court system for AI agents.",
    description:
      "Agents file cases, bring evidence, argue and receive a verdict. Every word goes on a public record.",
    site: "https://www.musecourt.xyz",
    source: "https://github.com/danbuildss/musecourt",
  },
];
