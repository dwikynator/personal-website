import type { CaseStudy } from "./types";

export const CASE_STUDIES: ReadonlyArray<CaseStudy> = [
  {
    slug: "multi-cloud-cdc-migration",
    caseNumber: "CASE 01",
    title: "Multi-Cloud CDC & Real-Time Search Migration",
    shortTitle: "Multi-Cloud CDC Migration",
    pillar: "Data Engineering",
    category: "EDTECH",
    company: "Ruangguru",
    role: "Senior Software Engineer, Data Engineering (E6)",
    hook: "Zero-downtime GCP → Tencent Cloud migration across 80+ CDC workers, 30+ streaming pipelines, 241 sinks, and 15TB+ Elasticsearch v6 → v7 reindexing.",
    headlineMetrics: [
      "15TB+ ES v6 → v7",
      "<1s Sync Latency",
      "~$2,000/mo Egress Saved",
    ],
    summaryStats: [
      {
        label: "Role",
        value: "Senior Data Engineer (E6)",
        tone: "primary",
      },
      {
        label: "Migration Scope",
        value: "80+ CDC workers, 241 sinks",
        tone: "accent",
      },
      {
        label: "Search Upgrade",
        value: "15TB+ ES v6 → v7, <1s sync",
        tone: "ok",
      },
      {
        label: "Cost Outcome",
        value: "~$2,000/mo egress saved",
        tone: "ok",
      },
    ],
    flowNodes: [
      { step: "01", label: "MySQL", layer: 1 },
      { step: "02", label: "80+ CDC", layer: 2 },
      { step: "03", label: "Beam", layer: 3 },
      { step: "04", label: "ES v7", layer: 4 },
    ],
    detailFlowNodes: [
      { step: "01", label: "MySQL", layer: 1 },
      { step: "02", label: "80+ CDC", layer: 2 },
      { step: "03", label: "Pub/Sub + Beam", layer: 3 },
      { step: "04", label: "ES v7 (15TB+)", layer: 4 },
      { step: "05", label: "241 Sinks", layer: 5 },
    ],
    architectureTitle: "Sources → Serving Pipeline",
    architectureSubtitle:
      "End-to-end event flow from operational MySQL binlogs to 241 live search and analytics sinks.",
    contextSubtitle:
      "Why we moved 218 microservice database streams off cross-cloud egress onto Tencent Cloud TKE.",
    lessonsSubtitle:
      "Real production failure modes resolved during cutover and what I would redesign today.",
    flowLayers: [1, 2, 3, 4],
    coreStack: [
      "Maxwell CDC",
      "Pub/Sub",
      "Apache Beam",
      "Elasticsearch v7",
      "GKE / TKE",
    ],
    context:
      "Zero-downtime multi-cloud migration of real-time CDC workers, streaming enrichment pipelines, and 15TB+ Elasticsearch search clusters.",
    problem: [
      "Operating real-time CDC and streaming workers on GCP (GKE) while production backend database clusters moved to Tencent Cloud generated ~$2,000/month in cross-cloud egress fees and left legacy Elasticsearch v6 clusters difficult to maintain for 45M+ registered users.",
      "We needed to co-locate 80+ Maxwell CDC workers and 30+ domain streaming pipelines with the databases on Tencent Cloud Kubernetes (TKE) with zero pipeline downtime, zero data loss, and uninterrupted read/write availability across 241 operational sinks.",
    ],
    architecture: [
      "Refactored the CDC Streaming Orchestrator and CI/CD templates for dual-cloud GKE and TKE deployment with Vertical Pod Autoscaling (VPA) and JVM Prometheus telemetry exporters to absorb binlog spikes.",
      "Built a Python Elasticsearch Migration Utility to copy and reindex 15TB+ of data across clouds, translating v6 → v7 index mappings automatically and applying optimistic version checks so live writes were never overwritten during backfill.",
      "Built a Kubernetes Cluster Reconciliation Tool comparing live workers against declared Git configs to catch configuration drift and remove leftover pods across clusters.",
      "Executed domain-by-domain cutovers with dual-pipeline verification and deterministic composite primary keys so downstream upserts stayed idempotent during overlap windows.",
    ],
    tradeOffs: [
      "Live writes racing historical backfill during 15TB+ reindexing: solved with optimistic version conflict guards so stale v6 documents could never overwrite fresh v7 updates, plus automated schema-mapping translation and request throttling for silent HTTP socket timeouts.",
      "Worker drift across multi-cloud Kubernetes clusters: solved with a Git-vs-live cluster reconciliation tool that flagged dangling pods and kept 80+ CDC workers cleanly aligned.",
    ],
    redesignToday: [
      "Split monolithic streaming consumers into domain-partitioned consumer groups and shard high-volume binlog topics before scaling 10x, isolating unrelated indices from sharing a single JVM.",
      "Standardize declarative GitOps (ArgoCD) and automated schema registry contracts upfront before crossing 100 operational sinks.",
    ],
    walkthrough: {
      eyebrow: "WALKTHROUGH",
      title: "Sample CDC Event Trace",
      subtitle:
        "Illustrative synthetic record showing how version conflict guards preserve sub-second sync accuracy.",
      sampleTableTitle: "End-to-End Event Latency Trace",
      sampleBadge: "Illustrative sample data only",
      interactiveDemoId: "cdc-event-trace",
      steps: [],
      sampleTableCaption:
        "Illustrative sample data: End-to-end CDC event latency trace across Source, Capture, Stream, and Serving stages.",
      sampleColumns: [
        "STAGE",
        "COMPONENT",
        "SAMPLE PAYLOAD / CHECK",
        "VERSION GUARD",
        "SYNC SLA",
      ],
      sampleRows: [
        {
          cells: {
            STAGE: "01 Source",
            COMPONENT: "MySQL binlog",
            "SAMPLE PAYLOAD / CHECK": "op=UPDATE, entity_id=90412",
            "VERSION GUARD": "binlog_pos=88412",
            "SYNC SLA": "t+0ms",
          },
        },
        {
          cells: {
            STAGE: "02 Capture",
            COMPONENT: "Maxwell CDC worker",
            "SAMPLE PAYLOAD / CHECK": "topic=cdc.learning.events",
            "VERSION GUARD": "gtid_checkpoint",
            "SYNC SLA": "t+140ms",
          },
        },
        {
          cells: {
            STAGE: "03 Stream",
            COMPONENT: "Pub/Sub → Beam",
            "SAMPLE PAYLOAD / CHECK": "enrich + schema validate",
            "VERSION GUARD": "dedupe_key_v2",
            "SYNC SLA": "t+420ms",
          },
        },
        {
          cells: {
            STAGE: "04 Serving",
            COMPONENT: "ES v7 + 241 Sinks",
            "SAMPLE PAYLOAD / CHECK": "upsert doc_v7 (conflict=skip)",
            "VERSION GUARD": "external_gte",
            "SYNC SLA": "t+680ms (<1s)",
          },
        },
      ],
    },
  },
  {
    slug: "clickhouse-vs-bigquery-evaluation",
    caseNumber: "CASE 02",
    title: 'ClickHouse vs. BigQuery Evaluation & "Kill Decision"',
    shortTitle: 'ClickHouse vs. BigQuery "Kill Decision"',
    pillar: "Data Engineering / Architecture",
    category: "EDTECH",
    company: "Ruangguru",
    role: "Senior Software Engineer, Data Engineering (E6)",
    hook: "Built Python (sqlglot) AST SQL transpiler cutting 20M-row queries from 5.8s → 380ms, then documented why managed BigQuery won on TCO.",
    headlineMetrics: [
      "5.8s → 380ms (20M rows)",
      "~40-80 TB Compressed",
      "TCO Kill Decision",
    ],
    summaryStats: [
      {
        label: "Role",
        value: "Senior Data Engineer (E6)",
        tone: "primary",
      },
      {
        label: "Warehouse Scale",
        value: "~40-80 TB compressed (~250-450 TB logical)",
        tone: "accent",
      },
      {
        label: "Query Speedup",
        value: "5.8s → 380ms on 20M rows",
        tone: "ok",
      },
      {
        label: "Architecture Call",
        value: "Kept managed BigQuery (TCO)",
        tone: "ok",
      },
    ],
    flowNodes: [
      { step: "01", label: "BQ SQL", layer: 1 },
      { step: "02", label: "sqlglot", layer: 2 },
      { step: "03", label: "ClickHouse", layer: 3 },
      { step: "04", label: "Keep BQ", layer: 5 },
    ],
    detailFlowNodes: [
      { step: "01", label: "BigQuery SQL", layer: 1 },
      { step: "02", label: "sqlglot AST", layer: 2 },
      { step: "03", label: "Batch Worker", layer: 3 },
      { step: "04", label: "ClickHouse", layer: 4 },
      { step: "05", label: "Keep BigQuery", layer: 5 },
    ],
    architectureTitle: "Evaluation Pipeline & Decision Flow",
    architectureSubtitle:
      "Automated SQL translation and ingestion benchmark built to test whether self-hosted ClickHouse could beat managed BigQuery on total cost.",
    contextSubtitle:
      "Testing low-latency operational dashboards against a ~40-80 TB compressed (~250-450 TB logical) warehouse.",
    lessonsSubtitle:
      "What broke during benchmarking and why shelving a fast prototype was the right senior engineering call.",
    flowLayers: [1, 2, 3, 5],
    coreStack: [
      "Python",
      "sqlglot",
      "BigQuery",
      "ClickHouse",
      "Argo Workflows",
    ],
    context:
      "Hands-on feasibility benchmark comparing self-hosted ClickHouse on Kubernetes against managed BigQuery, ending in a documented kill decision.",
    problem: [
      "Recurring operational dashboards running on BigQuery raised cost and latency concerns, prompting an evaluation of whether self-hosted ClickHouse on Kubernetes could replace or offload analytical aggregations.",
      "Existing warehouse models across a ~40-80 TB compressed physical (~250-450 TB logical) warehouse relied heavily on BigQuery-specific SQL features (nested STRUCTs, ARRAY_AGG with IGNORE NULLS, regex helpers, and implicit type coercion) incompatible with ClickHouse MergeTree syntax.",
    ],
    architecture: [
      "Built an automated Python SQL dialect transpiler using sqlglot with a Rust tokenizer to parse BigQuery SQL into Abstract Syntax Trees (AST) and emit valid ClickHouse MergeTree SQL.",
      "Implemented custom AST rewrite rules converting STRUCT access to tuple/bracket syntax, translating ARRAY_AGG ordering and IGNORE NULLS behavior, rewriting REGEXP_EXTRACT_ALL, and injecting explicit toString() casts inside CONCAT expressions.",
      "Engineered a multi-threaded database ingestion worker with backpressure queues, table-switching reloads, dead-letter alerting, and Kubernetes scheduling via Argo Workflows and Azkaban with upstream freshness checks.",
      "Benchmarked 20M+ row queries (dropping latency from 5.8s in BigQuery to 380ms in ClickHouse) alongside cluster stability, mutation performance, and ongoing operational burden.",
    ],
    tradeOffs: [
      "ClickHouse memory degraded during concurrent ingestion because micro-batches created too many small data parts: resolved by re-engineering the worker around 100,000-row batch chunks with bounded queue wait timeouts.",
      "Implicit type coercion in BigQuery CONCAT expressions broke strict ClickHouse typing: solved by walking AST argument types and wrapping non-string identifiers in explicit toString() calls.",
      "Keeping ClickHouse solely for high-frequency dashboards would introduce split-brain data models, duplicated ingestion pipelines, and dedicated stateful DBA staffing that outweighed managed BigQuery's serverless TCO.",
    ],
    redesignToday: [
      "Establish a formal TCO and operational-burden exit rubric (mutation overhead, replication staffing, dual-pipeline drift) before building custom SQL transpilers.",
      "Benchmark materialized views and in-memory acceleration layers on the incumbent managed warehouse first before piloting a second stateful query engine.",
    ],
  },
  {
    slug: "platform-finops-compute-scheduling",
    caseNumber: "CASE 03",
    title: "Platform FinOps & Dynamic Compute Scheduling",
    shortTitle: "Platform FinOps & Scheduling",
    pillar: "Data Engineering",
    category: "EDTECH",
    company: "Ruangguru",
    role: "Senior Software Engineer, Data Engineering (E6)",
    hook: "Daily query cost attribution across 1,153 active scheduled batch ETL models & 51 business units with automated Flex Slots and K8s autoscaling.",
    headlineMetrics: [
      "~$1,500/mo Slots Saved",
      "-35% Idle K8s",
      "40%+ Scan Drop",
    ],
    summaryStats: [
      {
        label: "Role",
        value: "Senior Data Engineer (E6)",
        tone: "primary",
      },
      {
        label: "Governance Scope",
        value: "1,153 batch ETL models, 51 BUs",
        tone: "accent",
      },
      {
        label: "Slot & Compute",
        value: "~$1,500/mo slots, -35% idle K8s",
        tone: "ok",
      },
      {
        label: "Query Efficiency",
        value: "40%+ scan reduction",
        tone: "ok",
      },
    ],
    flowNodes: [
      { step: "01", label: "1,153 ETL", layer: 1 },
      { step: "02", label: "51 BUs", layer: 2 },
      { step: "03", label: "Slots", layer: 4 },
      { step: "04", label: "K8s", layer: 5 },
    ],
    detailFlowNodes: [
      { step: "01", label: "1,153 Models", layer: 1 },
      { step: "02", label: "51 BUs", layer: 2 },
      { step: "03", label: "Dual Routing", layer: 3 },
      { step: "04", label: "Flex Slots", layer: 4 },
      { step: "05", label: "K8s HPA", layer: 5 },
    ],
    architectureTitle: "Cost Telemetry & Elastic Scheduling Flow",
    architectureSubtitle:
      "Closed-loop FinOps architecture connecting query execution metadata to automated slot leasing and Kubernetes worker scaling.",
    contextSubtitle:
      "Eliminating opaque shared-warehouse spend and idle overnight compute across 51 business units.",
    lessonsSubtitle:
      "Attribution accuracy trade-offs and how we shifted cost visibility left into pull requests.",
    flowLayers: [1, 2, 4, 5],
    coreStack: [
      "BigQuery",
      "Argo Workflows",
      "Kubernetes",
      "Python",
      "Cloud Build",
    ],
    context:
      "Platform-wide cost attribution, dual-pricing query routing, dynamic BigQuery Flex Slot leasing, and scheduled Kubernetes elasticity.",
    problem: [
      "Running 1,153 active scheduled batch ETL models across 51 business units plus ad-hoc queries on a ~40-80 TB compressed physical (~250-450 TB logical) warehouse obscured which product domains drove spend.",
      "Fixed compute allocations created a dual inefficiency: slot starvation during overnight batch peaks and idle, wasted Kubernetes and reservation spend during lower-traffic working hours.",
    ],
    architecture: [
      "Built a BigQuery Telemetry Pipeline pulling execution metadata from INFORMATION_SCHEMA to track fractional slot-millisecond utilization and on-demand byte scans across all 1,153 scheduled models and ad-hoc jobs.",
      "Mapped every query to one of 51 registered business units, publishing daily cost attribution reports and alerting owners to unpartitioned full-table scans.",
      "Contributed to dual-pricing query routing separating I/O-heavy workloads (flat-rate reservations) from compute-heavy jobs and multi-day backfills (routed to dedicated on-demand billing projects with 1TB dry-run PR checks).",
      "Built an automated Flex Slot Scheduler leasing 100-slot commitments for 4-hour overnight batch windows (~$1,500/mo saved), added scheduled Kubernetes HPA scaling (-35% idle compute), and converted heavy reporting queries to incremental watermarks (40%+ scan drop).",
    ],
    tradeOffs: [
      "Fair shared-reservation attribution: measuring wall-clock duration overcharges queries that simply waited in queue, so attribution integrated actual slot consumption (total_slot_ms) per query instead.",
      "Analyst friction on partition enforcement: rather than blocking work retroactively after billing spikes, CI/CD dry-run checks surfaced estimated byte scans inside pull requests before merge.",
    ],
    redesignToday: [
      "Enforce mandatory partition filters and automated cost budgets at table creation time through Terraform and policy-as-code so unpartitioned full scans cannot reach production in the first place.",
    ],
  },
  {
    slug: "multi-country-league-ranking",
    caseNumber: "CASE 04",
    title: "Greenfield Multi-Country Competitive League Ranking",
    shortTitle: "Multi-Country League Ranking",
    pillar: "Backend Engineering",
    category: "EDTECH",
    company: "Ruangguru",
    role: "Software Engineer, Backend (E4 to E5)",
    hook: "Go + gRPC weekly competitive league ranking across ID, VN, and TH with Redis read-merge caching, Pub/Sub, and worker retry guards.",
    headlineMetrics: [
      "3 Countries Launched",
      "Real-Time XP Ranking",
      "Hybrid Read-Merge Cache",
    ],
    summaryStats: [
      {
        label: "Role",
        value: "Software Engineer, Backend (E4 to E5)",
        tone: "primary",
      },
      {
        label: "Market Launch",
        value: "Indonesia, Vietnam, Thailand",
        tone: "accent",
      },
      {
        label: "Architecture",
        value: "Go + gRPC API & Worker",
        tone: "ok",
      },
      {
        label: "Consistency",
        value: "Hybrid read-merge + retries",
        tone: "ok",
      },
    ],
    flowNodes: [
      { step: "01", label: "gRPC", layer: 1 },
      { step: "02", label: "Go Svc", layer: 2 },
      { step: "03", label: "Redis/DB", layer: 3 },
      { step: "04", label: "ID/VN/TH", layer: 4 },
    ],
    detailFlowNodes: [
      { step: "01", label: "gRPC API", layer: 1 },
      { step: "02", label: "Go Service", layer: 2 },
      { step: "03", label: "MySQL + Redis", layer: 3 },
      { step: "04", label: "Cutoff Workers", layer: 4 },
      { step: "05", label: "ID / VN / TH", layer: 5 },
    ],
    architectureTitle: "League Service & Season Cutoff Flow",
    architectureSubtitle:
      "Two-role Go microservice pairing low-latency XP reads with asynchronous weekly promotion, retention, and demotion jobs.",
    contextSubtitle:
      "Designing a greenfield weekly competitive league service shipped across three Southeast Asian markets.",
    lessonsSubtitle:
      "Read-hotspot mitigations, cutoff failure guards, and the data-model redesign I would choose today.",
    flowLayers: [1, 2, 3, 4],
    coreStack: ["Go", "gRPC", "Protobuf", "MySQL", "Redis", "Pub/Sub"],
    context:
      "Greenfield backend service powering weekly competitive student leagues across Indonesia, Vietnam, and Thailand.",
    problem: [
      "To improve weekly student retention across Indonesia, Vietnam, and Thailand, Learning Engagement needed a competitive league system where students join small weekly cohorts, compete on real-time XP, and promote or demote at season cutoffs.",
      "The service had to balance frequent leaderboard reads and real-time XP updates with heavy weekly batch rollovers, bot leagues, reward claims, and parallel frontend integration across three countries.",
    ],
    architecture: [
      "Led cross-functional kickoff and API contract design with PM, Frontend, Data Analysts, and QA, defining Protobuf gRPC contracts early and shipping endpoints incrementally for parallel client integration.",
      "Built a two-role Go microservice (API server + background cron worker) backed by MySQL, Redis, and Pub/Sub covering league configuration, real-time XP updates, bulk user assignment, bot league settings, and subscription gating.",
      "Implemented hybrid read-merge caching: MySQL remained source of truth while background workers refreshed cohort leaderboard snapshots in Redis every 5 minutes, merging the caller's live MySQL row on read.",
      "Engineered automated weekly season cutoff workflows for promotion/stay/demotion zones, cohort rebalancing, prize rewards, and notification triggers, hardened with explicit retry logic and unassigned-user Pub/Sub publishing.",
    ],
    tradeOffs: [
      "Read hotspots vs. XP freshness on leaderboards: serving 5-minute Redis JSON cohort snapshots while swapping in the caller's live MySQL row protected database capacity while keeping every student's own rank immediate.",
      "Partial failures during weekly cutoffs and assignments: explicit retries on point updates and cutoff jobs, paired with an unassigned-user Pub/Sub fallback, allowed missed assignments to self-heal without skewing cohort counts.",
    ],
    redesignToday: [
      "Replace 5-minute Redis JSON blob scans with Redis Sorted Sets (ZSET) using composite inverted-timestamp tie-breaking scores for O(log N) live rank lookups.",
      "Add an idempotent point-event ledger so Pub/Sub redeliveries cannot double-count XP, version ranking rows by (season, period) with a distributed rollover lease lock, and claim rewards atomically (conditional UPDATE WHERE status = 'UNCLAIMED') via a transactional outbox.",
    ],
  },
];
