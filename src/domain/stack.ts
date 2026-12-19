import type { StackStage } from "./types";

export const STACK_STAGES: ReadonlyArray<StackStage> = [
  {
    id: "ingest",
    index: "01",
    title: "Ingest & Stream",
    layer: 1,
    tools: [
      {
        id: "maxwell-cdc",
        name: "Maxwell CDC",
        iconId: "maxwell-cdc",
        layer: 1,
        tracks: ["data"],
        productionUsage:
          "Operated 80+ Maxwell CDC workers capturing MySQL binlogs across 218 microservice databases into Pub/Sub and streaming pipelines with sub-second search sync latency.",
        contextLabel: "CDC ingestion",
      },
      {
        id: "pubsub",
        name: "Pub/Sub",
        iconId: "pubsub",
        layer: 1,
        tracks: ["data", "backend"],
        productionUsage:
          "Routed real-time change-capture events across 30+ streaming pipelines and decoupled asynchronous workers for multi-country competitive league ranking.",
        contextLabel: "Event bus",
      },
      {
        id: "kafka",
        name: "Apache Kafka",
        shortName: "Kafka",
        iconId: "kafka",
        layer: 1,
        tracks: ["data", "backend"],
        productionUsage:
          "Streamed real-time product catalog updates into Go discovery and search services for e-commerce systems.",
        contextLabel: "Streaming log",
      },
      {
        id: "beam",
        name: "Apache Beam",
        shortName: "Beam",
        iconId: "beam",
        layer: 1,
        tracks: ["data"],
        productionUsage:
          "Built and maintained managed streaming pipelines transforming database change events into 241 operational search and analytics sinks.",
        contextLabel: "Stream transform",
      },
    ],
  },
  {
    id: "storage",
    index: "02",
    title: "Storage & Lakehouse",
    layer: 2,
    tools: [
      {
        id: "bigquery",
        name: "BigQuery",
        iconId: "bigquery",
        layer: 2,
        tracks: ["data"],
        productionUsage:
          "Managed a ~40-80 TB compressed (~250-450 TB logical) warehouse across 1,153 scheduled batch models, dual-pricing query routing, and incremental watermark conversions.",
        contextLabel: "Data warehouse",
      },
      {
        id: "clickhouse",
        name: "ClickHouse",
        iconId: "clickhouse",
        layer: 2,
        tracks: ["data", "backend"],
        productionUsage:
          "Evaluated self-hosted ClickHouse with an automated Python SQL transpiler, cutting 20M-row query latency from 5.8s to 380ms before documenting the TCO keep-BigQuery decision.",
        contextLabel: "OLAP evaluation",
      },
      {
        id: "gcs-parquet",
        name: "GCS / Parquet",
        iconId: "iceberg-parquet",
        layer: 2,
        tracks: ["data"],
        productionUsage:
          "Standardized Parquet file sizing across 1,022 daily tables from 218 databases, cutting temporary staging storage by 30% within a 60-minute SLA.",
        contextLabel: "Staging format",
      },
      {
        id: "mysql",
        name: "MySQL",
        iconId: "mysql",
        layer: 2,
        tracks: ["data", "backend"],
        productionUsage:
          "Backed high-throughput Go microservices (4,100 peak RPS pattern) and served as the primary OLTP source for 218 binlog-captured microservice databases.",
        contextLabel: "OLTP database",
      },
    ],
  },
  {
    id: "compute",
    index: "03",
    title: "Search & Compute",
    layer: 3,
    tools: [
      {
        id: "elasticsearch",
        name: "Elasticsearch v7",
        iconId: "elasticsearch",
        layer: 3,
        tracks: ["data", "backend"],
        productionUsage:
          "Built a Python utility to copy and reindex 15TB+ across clouds while upgrading Elasticsearch v6 to v7 with live conflict checks and sub-second sync.",
        contextLabel: "Search indexing",
      },
      {
        id: "python",
        name: "Python / sqlglot",
        iconId: "python",
        layer: 3,
        tracks: ["data"],
        productionUsage:
          "Built an AST-based BigQuery-to-ClickHouse SQL transpiler, multi-threaded ingestion workers, 15TB+ search migration utilities, and daily cost-attribution scripts.",
        contextLabel: "Data tooling",
      },
      {
        id: "sql",
        name: "SQL Analytics",
        shortName: "SQL",
        iconId: "sql",
        layer: 3,
        tracks: ["data", "backend"],
        productionUsage:
          "Maintained core revenue and order reporting models across seven transaction states with zero SLA breaches, plus incremental conversions cutting scan volume by 40%+.",
        contextLabel: "Analytical SQL",
      },
      {
        id: "go",
        name: "Go Workers",
        shortName: "Go",
        iconId: "go",
        layer: 3,
        tracks: ["data", "backend"],
        productionUsage:
          "Built greenfield Go services and background workers for multi-country league ranking, gamification (41:1 read/write, 4,100 peak RPS), and search indexing.",
        contextLabel: "Backend services",
      },
    ],
  },
  {
    id: "orchestration",
    index: "04",
    title: "Orchestration & FinOps",
    layer: 4,
    tools: [
      {
        id: "argo",
        name: "Argo Workflows",
        shortName: "Argo",
        iconId: "argo",
        layer: 4,
        tracks: ["data"],
        productionUsage:
          "Orchestrated containerized batch data pipelines and automated cloud resource schedules on Kubernetes clusters.",
        contextLabel: "Workflow engine",
      },
      {
        id: "azkaban",
        name: "Azkaban",
        iconId: "azkaban",
        layer: 4,
        tracks: ["data"],
        productionUsage:
          "Scheduled and monitored 1,153 active daily batch ETL models supporting analytics across 51 business units.",
        contextLabel: "Batch scheduler",
      },
      {
        id: "finops",
        name: "Flex Slots",
        iconId: "finops",
        layer: 4,
        tracks: ["data"],
        productionUsage:
          "Built an automated BigQuery Flex Slot leasing scheduler aligned to peak batch windows, saving roughly $1,500/month in analytical compute spend.",
        contextLabel: "Cost optimization",
      },
      {
        id: "cost-tracking",
        name: "Cost Tracking",
        iconId: "grafana",
        layer: 4,
        tracks: ["data"],
        productionUsage:
          "Built daily warehouse cost attribution across 1,153 batch models and 51 business units to identify expensive scans and drive incremental rewrites.",
        contextLabel: "FinOps attribution",
      },
    ],
  },
  {
    id: "infra",
    index: "05",
    title: "Infra & Delivery",
    layer: 5,
    tools: [
      {
        id: "kubernetes",
        name: "Kubernetes",
        iconId: "kubernetes",
        layer: 5,
        tracks: ["data", "backend"],
        productionUsage:
          "Ran CDC workers, Go microservices, and scheduled cluster autoscaling across GKE and TKE, cutting idle compute waste by 35% with Git drift reconciliation.",
        contextLabel: "Container orchestration",
      },
      {
        id: "docker",
        name: "Docker",
        iconId: "docker",
        layer: 5,
        tracks: ["data", "backend"],
        productionUsage:
          "Packaged Go services, Python migration tools, and batch workflow runners into reproducible container images across multi-cloud clusters.",
        contextLabel: "Container runtime",
      },
      {
        id: "gcp",
        name: "GCP",
        iconId: "gcp",
        layer: 5,
        tracks: ["data", "backend"],
        productionUsage:
          "Operated production BigQuery, Pub/Sub, Dataflow, Cloud Storage, and GKE workloads supporting a 45M+ user edutech platform.",
        contextLabel: "Cloud platform",
      },
      {
        id: "tencent-cloud",
        name: "Tencent Cloud",
        iconId: "tencent-cloud",
        layer: 5,
        tracks: ["data"],
        productionUsage:
          "Collaborated on a zero-downtime GCP-to-Tencent Cloud migration of 80+ CDC workers and 241 sinks, eliminating roughly $2,000/month in cross-cloud egress.",
        contextLabel: "Multi-cloud target",
      },
    ],
  },
];
