export type KnowledgeGraphEntityType =
  | 'person'
  | 'polity'
  | 'dynasty'
  | 'place'
  | 'organization'
  | 'event'
  | 'institution'
  | 'concept'
  | (string & {});

export type KnowledgeGraphIdentityStatus =
  'approved' | 'provisional' | 'ambiguous' | (string & {});

export type KnowledgeGraphRelationshipStatus =
  'supported' | 'partial' | 'disputed' | 'traditional' | 'unresolved';

export type KnowledgeGraphEvidenceStatus =
  'supports' | 'partial' | 'contradicts' | 'cannot_assess' | (string & {});

export interface KnowledgeGraphEntity {
  id: string;
  type: KnowledgeGraphEntityType;
  name: string;
  name_variants: string[];
  description: string;
  identity_status: KnowledgeGraphIdentityStatus;
  event_slug?: string;
}

export interface KnowledgeGraphDatePoint {
  year?: number;
  month?: number;
  day?: number;
}

export interface KnowledgeGraphValidTime {
  start?: KnowledgeGraphDatePoint | null;
  end?: KnowledgeGraphDatePoint | null;
  precision?: string;
  certainty?: string;
  calendar?: string;
}

export type KnowledgeGraphEvidenceMode = 'claim_linked' | 'direct_source';

export interface KnowledgeGraphEvidence {
  event_slug: string;
  source_id: string;
  claim_id?: string;
  /**
   * Optional explicit evidence mode exported by the backend. When absent,
   * the frontend derives it: claim-linked when `claim_id` is present,
   * direct-source otherwise.
   */
  evidence_mode?: KnowledgeGraphEvidenceMode | (string & {});
  assessment_status: KnowledgeGraphEvidenceStatus;
  locator?: string;
  note?: string;
  reviewer?: string;
  reviewer_type?: string;
  assessed_at?: string;
  /**
   * Optional human-review workflow state exported by the backend
   * (e.g. `pending`, `in_review`, `reviewed`, `approved`). Absent means no
   * human review has been recorded for this assessment.
   */
  human_review_status?: string;
}

export interface KnowledgeGraphHumanReview {
  reviewer?: string;
  reviewed_at?: string;
  status: string;
  note?: string;
  questions?: string[];
  /** Index of the evidence entry this review targets; absent = whole edge. */
  evidence_index?: number;
  proposed_correction?: unknown;
}

export interface KnowledgeGraphRelationship {
  id: string;
  source: string;
  type: string;
  target: string;
  valid_time: KnowledgeGraphValidTime | null;
  evidence: KnowledgeGraphEvidence[];
  status: KnowledgeGraphRelationshipStatus;
  notes?: string;
  /** Optional human-review records exported by the backend (schema v3+). */
  human_reviews?: KnowledgeGraphHumanReview[];
}

export interface KnowledgeGraph {
  schema_version: string;
  graph_id: string;
  entities: KnowledgeGraphEntity[];
  relationships: KnowledgeGraphRelationship[];
  event_index: unknown;
  source_index: unknown;
  stats: Record<string, unknown>;
}
