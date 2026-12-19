import type { ContactChannel, ProfileHero, ProfileSpec } from "./types";

export const CONTACT_CHANNELS: ReadonlyArray<ContactChannel> = [
  {
    id: "email",
    label: "Email",
    display: "dwikyerl@gmail.com",
    href: "mailto:dwikyerl@gmail.com",
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    display: "GitHub",
    href: "https://github.com/dwikyerl",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    display: "LinkedIn",
    href: "https://linkedin.com/in/dwikyerlangga",
    external: true,
  },
];

export const PROFILE_HERO: ProfileHero = {
  statusBadge: "open_to_roles: true",
  name: "Dwiky Erlangga",
  title: "Senior Data & Backend Engineer",
  summary:
    "6.5+ years building production Go microservices (4,100 peak RPS) and multi-cloud data platforms (~40-80 TB warehouse) across Southeast Asian edutech (45M+ users) and e-commerce.",
  primaryCta: {
    label: "Explore Stack",
    href: "#stack",
  },
  secondaryCta: {
    label: "Download Resume PDF",
    mobileLabel: "Resume PDF",
    href: "/resume.pdf",
  },
};

export const PROFILE_SPECS: ReadonlyArray<ProfileSpec> = [
  {
    track: "data",
    label: "Data Engineer",
    shortLabel: "Data",
    comment: "# live role lens (synced with Core Stack below)",
    kind: "EngineerSpec",
    role: "Senior Data Engineer (E6)",
    experience: "6.5+ years (5y Backend + ~2y Data)",
    domains: ["edutech", "e-commerce"],
    scale: [
      { key: "users", value: "45M+ registered (SEA edutech)" },
      { key: "warehouse", value: "~40-80 TB compressed (~250-450 TB logical)" },
      {
        key: "pipelines",
        value: "80+ CDC workers, 1,153 batch models, 51 BUs",
      },
    ],
    focus: [
      "Zero-downtime multi-cloud CDC & search migrations",
      "BigQuery, ClickHouse & Elasticsearch v7 performance",
      "Cloud FinOps & dynamic Kubernetes scheduling",
    ],
    stack: ["Go", "Python", "SQL", "BigQuery", "Kafka", "Kubernetes"],
  },
  {
    track: "backend",
    label: "Backend Engineer",
    shortLabel: "Backend",
    comment: "# live role lens (synced with Core Stack below)",
    kind: "EngineerSpec",
    role: "Senior Backend Engineer (E6)",
    experience: "6.5+ years (5y Backend + ~2y Data)",
    domains: ["edutech", "e-commerce"],
    scale: [
      { key: "platform", value: "450+ microservices across ID, VN, and TH" },
      { key: "throughput", value: "4,100 peak RPS (41:1 read-to-write ratio)" },
      {
        key: "services",
        value: "Greenfield league ranking, gamification, LMS",
      },
    ],
    focus: [
      "High-throughput Go & gRPC services with Redis caching",
      "Graph-backed scheduling & multi-country competitions",
      "API contracts, Protobuf migrations & Elasticsearch v7",
    ],
    stack: ["Go", "gRPC", "MySQL", "Redis", "Neo4j", "Kubernetes"],
  },
];
