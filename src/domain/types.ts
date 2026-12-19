/**
 * Pure domain types with zero framework imports.
 * Presentation components depend on these types; never the reverse.
 */

export type RoleTrack = "data" | "backend";

export type LayerId = 1 | 2 | 3 | 4 | 5;

export type TechIconId =
  | "kafka"
  | "maxwell-cdc"
  | "pubsub"
  | "beam"
  | "grpc"
  | "graphql"
  | "duckdb"
  | "bigquery"
  | "clickhouse"
  | "mysql"
  | "postgres"
  | "iceberg-parquet"
  | "go"
  | "python"
  | "elasticsearch"
  | "spark"
  | "redis"
  | "neo4j"
  | "sql"
  | "airflow"
  | "dbt"
  | "argo"
  | "azkaban"
  | "finops"
  | "grafana"
  | "kubernetes"
  | "docker"
  | "gcp"
  | "tencent-cloud"
  | "terraform"
  | "github-actions";

export interface ContactChannel {
  id: "email" | "github" | "linkedin";
  label: string;
  display: string;
  href: string;
  external: boolean;
}

export interface ProfileHero {
  statusBadge: string;
  name: string;
  title: string;
  summary: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    mobileLabel: string;
    href: string;
  };
}

export interface ProfileSpec {
  track: RoleTrack;
  label: string;
  shortLabel: string;
  comment: string;
  kind: string;
  role: string;
  experience: string;
  domains: ReadonlyArray<string>;
  scale: ReadonlyArray<{
    key: string;
    value: string;
  }>;
  focus: ReadonlyArray<string>;
  stack: ReadonlyArray<string>;
}

export interface StackTool {
  id: string;
  name: string;
  shortName?: string;
  iconId: TechIconId;
  layer: LayerId;
  tracks: ReadonlyArray<RoleTrack>;
  productionUsage: string;
  contextLabel: string;
}

export interface StackStage {
  id: string;
  index: string;
  title: string;
  layer: LayerId;
  tools: ReadonlyArray<StackTool>;
}

export interface ExperienceEntry {
  id: string;
  category: string;
  company: string;
  role: string;
  dates: string;
  location: string;
  summary: string;
  highlights: ReadonlyArray<string>;
  stack: ReadonlyArray<string>;
  defaultOpen?: boolean;
}

export interface PipelineStep {
  id: string;
  stage: string;
  layer: LayerId;
  title: string;
  summary: string;
  detail: string;
}

export interface SyntheticRow {
  cells: Record<string, string>;
}

export interface PipelineWalkthrough {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  sampleTableTitle?: string;
  sampleBadge?: string;
  steps: ReadonlyArray<PipelineStep>;
  sampleTableCaption: string;
  sampleColumns: ReadonlyArray<string>;
  sampleRows: ReadonlyArray<SyntheticRow>;
  /**
   * Optional v2 seam: when populated, a React Island (`client:visible`)
   * can mount inside the walkthrough slot without refactoring v1 markup.
   */
  interactiveDemoId?: string;
}

export interface CaseStudyFlowNode {
  step: string;
  label: string;
  layer: LayerId;
}

export interface CaseStudyStat {
  label: string;
  value: string;
  tone: "primary" | "accent" | "ok";
}

export interface CaseStudy {
  slug: string;
  caseNumber: string;
  title: string;
  shortTitle: string;
  pillar: string;
  category: string;
  company: string;
  role: string;
  hook: string;
  headlineMetrics: ReadonlyArray<string>;
  summaryStats: ReadonlyArray<CaseStudyStat>;
  flowNodes: ReadonlyArray<CaseStudyFlowNode>;
  detailFlowNodes: ReadonlyArray<CaseStudyFlowNode>;
  architectureTitle: string;
  architectureSubtitle: string;
  contextSubtitle: string;
  lessonsSubtitle: string;
  flowLayers: ReadonlyArray<LayerId>;
  coreStack: ReadonlyArray<string>;
  context: string;
  problem: ReadonlyArray<string>;
  architecture: ReadonlyArray<string>;
  tradeOffs: ReadonlyArray<string>;
  redesignToday: ReadonlyArray<string>;
  walkthrough?: PipelineWalkthrough;
}

export interface EducationEntry {
  id: string;
  category: string;
  institution: string;
  program: string;
  dates: string;
  location: string;
  summary: string;
  highlights: ReadonlyArray<string>;
  defaultOpen?: boolean;
}
