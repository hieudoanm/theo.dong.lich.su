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

export interface KnowledgeGraphEvidence {
  event_slug: string;
  source_id: string;
  claim_id?: string;
  assessment_status: KnowledgeGraphEvidenceStatus;
  locator?: string;
  note?: string;
  reviewer?: string;
  reviewer_type?: string;
  assessed_at?: string;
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
