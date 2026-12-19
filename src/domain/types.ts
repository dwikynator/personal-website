/**
 * Pure domain types with zero framework imports.
 * Presentation components depend on these types; never the reverse.
 */

export type RoleTrack = "data" | "backend";

export type LayerId = 1 | 2 | 3 | 4 | 5;

export interface ProfileSpec {
  track: RoleTrack;
  label: string;
  entries: ReadonlyArray<{
    key: string;
    value: string;
  }>;
}

export interface StackTool {
  id: string;
  name: string;
  iconId: string;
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

export interface CaseStudy {
  slug: string;
  title: string;
  pillar: string;
  category: string;
  company: string;
  role: string;
  hook: string;
  headlineMetrics: ReadonlyArray<string>;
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
