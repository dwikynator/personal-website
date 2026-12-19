import type { EducationEntry } from "./types";

export const ABOUT_STORY = {
  bio: "6.5+ years building production microservices and large-scale data infrastructure in Indonesia.",
  location: "Jakarta, Indonesia",
  paragraphs: [
    "I started in a flat 12-person product and engineering team at Hijup (E-Commerce), building Go, Elasticsearch, Kafka, Node.js, and Ruby on Rails services. At Ruangguru (EdTech, 45M+ registered users across Indonesia, Vietnam, and Thailand), I spent 5 years shipping Go microservices across a 450+ service ecosystem, earning two consecutive promotions in 2022 to Senior Software Engineer (E6).",
    "In August 2023 I made a lateral move into Data Engineering across 218 microservice databases, 1,153 active scheduled batch ETL models, and a ~40-80 TB compressed physical (~250-450 TB logical) BigQuery warehouse. Working on both sides taught me to treat data pipelines with backend-grade contracts, testing, and cost discipline.",
    "How I work with teams: contract-first API and schema alignment with PMs, Frontend, Data Analysts, and QA; incremental shipping so teams can integrate in parallel; and pragmatic TCO trade-offs over resume-driven complexity.",
  ],
} as const;

export const EDUCATION_ENTRIES: ReadonlyArray<EducationEntry> = [
  {
    id: "hacktiv8-jakarta",
    category: "CODING BOOTCAMP",
    institution: "Hacktiv8 Jakarta",
    program: "12-Week Fullstack JavaScript Coding Bootcamp (Academic Honors)",
    dates: "Batch 19 · 2018",
    location: "Jakarta, Indonesia",
    summary:
      "Intensive foundation in algorithms, backend architecture, and full-stack software delivery.",
    highlights: [],
    defaultOpen: true,
  },
  {
    id: "universitas-trisakti",
    category: "UNIVERSITY",
    institution: "Universitas Trisakti",
    program: "B.Eng, Electrical Engineering (Computer System Concentration)",
    dates: "2013 → 2017",
    location: "Jakarta, Indonesia",
    summary:
      "Undergraduate degree in electrical engineering with a computer system concentration.",
    highlights: [],
    defaultOpen: true,
  },
];
