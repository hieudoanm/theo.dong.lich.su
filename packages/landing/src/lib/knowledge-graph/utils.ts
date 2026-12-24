import type {
  KnowledgeGraph,
  KnowledgeGraphEntity,
  KnowledgeGraphEvidence,
  KnowledgeGraphEvidenceMode,
  KnowledgeGraphRelationship,
  KnowledgeGraphRelationshipStatus,
} from './types';

export const RELATIONSHIP_STATUSES: KnowledgeGraphRelationshipStatus[] = [
  'supported',
  'partial',
  'disputed',
  'traditional',
  'unresolved',
];

export interface KnowledgeGraphFilters {
  query: string;
  entityType: string;
  relationshipType: string;
  status: string;
  minYear: number | null;
  maxYear: number | null;
}

export const EMPTY_GRAPH_FILTERS: KnowledgeGraphFilters = {
  query: '',
  entityType: 'all',
  relationshipType: 'all',
  status: 'all',
  minYear: null,
  maxYear: null,
};

export const normalizeGraphText = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLocaleLowerCase();

export const entityMatchesQuery = (
  entity: KnowledgeGraphEntity,
  query: string
): boolean => {
  const normalizedQuery = normalizeGraphText(query.trim());
  if (!normalizedQuery) return true;
  return [entity.name, entity.description, ...entity.name_variants].some(
    (value) => normalizeGraphText(value).includes(normalizedQuery)
  );
};

export const getEntityTypes = (graph: KnowledgeGraph): string[] =>
  [...new Set(graph.entities.map((entity) => entity.type))].sort();

export const getRelationshipTypes = (graph: KnowledgeGraph): string[] =>
  [
    ...new Set(graph.relationships.map((relationship) => relationship.type)),
  ].sort();

export const filterEntities = (
  graph: KnowledgeGraph,
  filters: KnowledgeGraphFilters
): KnowledgeGraphEntity[] =>
  graph.entities.filter(
    (entity) =>
      (filters.entityType === 'all' || entity.type === filters.entityType) &&
      entityMatchesQuery(entity, filters.query)
  );

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const readNumber = (value: unknown): number | null =>
  typeof value === 'number' && Number.isFinite(value) ? value : null;

const readYearFromRecord = (value: unknown): number | null => {
  if (!isRecord(value)) return null;
  const directYear = readNumber(value.year) ?? readNumber(value.start_year);
  if (directYear !== null) return directYear;
  for (const key of ['start', 'date', 'valid_time']) {
    const nestedYear = readYearFromRecord(value[key]);
    if (nestedYear !== null) return nestedYear;
  }
  return null;
};

const eventIndexEntry = (eventIndex: unknown, slug: string): unknown => {
  if (!eventIndex) return null;
  if (isRecord(eventIndex)) {
    const direct = eventIndex[slug];
    if (direct !== undefined) return direct;
    for (const [key, value] of Object.entries(eventIndex)) {
      if (key === slug) return value;
      if (
        isRecord(value) &&
        (value.slug === slug || value.event_slug === slug || value.id === slug)
      ) {
        return value;
      }
    }
  }
  if (Array.isArray(eventIndex)) {
    return eventIndex.find(
      (value) =>
        isRecord(value) &&
        (value.slug === slug || value.event_slug === slug || value.id === slug)
    );
  }
  return null;
};

export const getCanonicalEventYear = (
  graph: KnowledgeGraph,
  slug: string | undefined
): number | null => {
  if (!slug) return null;
  return readYearFromRecord(eventIndexEntry(graph.event_index, slug));
};

/**
 * How a relationship's temporal position was resolved. `explicit` means the
 * relationship carries its own structured `valid_time`; the other kinds are
 * inherited approximations from an associated canonical event and must not be
 * presented as the relationship's own period.
 */
export type RelationshipPeriodKind =
  'explicit' | 'event_endpoint' | 'evidence_fallback' | 'unknown';

export interface RelationshipPeriodResolution {
  kind: RelationshipPeriodKind;
  /** Start year of the relationship's own period, or inherited approximation. */
  startYear: number | null;
  /** End year of the relationship's own period (null when open/unknown). */
  endYear: number | null;
  /** Canonical event slug the temporal approximation was inherited from. */
  inheritedFromEventSlug: string | null;
}

/**
 * Resolves the temporal position of a relationship, keeping the relationship's
 * own period strictly separate from the period of associated canonical events.
 * The relationship's own period is only `explicit` `valid_time`; everything
 * else is an inherited approximation used for coarse filtering.
 */
export const resolveRelationshipPeriod = (
  graph: KnowledgeGraph,
  relationship: KnowledgeGraphRelationship
): RelationshipPeriodResolution => {
  const explicitStart = readNumber(relationship.valid_time?.start?.year);
  const explicitEnd = readNumber(relationship.valid_time?.end?.year);
  if (explicitStart !== null || explicitEnd !== null) {
    return {
      kind: 'explicit',
      startYear: explicitStart,
      endYear: explicitEnd,
      inheritedFromEventSlug: null,
    };
  }

  const entityById = new Map(
    graph.entities.map((entity) => [entity.id, entity])
  );
  const eventEndpoint = [relationship.source, relationship.target]
    .map((id) => entityById.get(id))
    .find((entity) => entity?.type === 'event' && entity.event_slug);
  const endpointYear = getCanonicalEventYear(graph, eventEndpoint?.event_slug);
  if (endpointYear !== null) {
    return {
      kind: 'event_endpoint',
      startYear: endpointYear,
      endYear: endpointYear,
      inheritedFromEventSlug: eventEndpoint?.event_slug ?? null,
    };
  }

  const evidenceSlug = relationship.evidence[0]?.event_slug;
  const evidenceYear = getCanonicalEventYear(graph, evidenceSlug);
  if (evidenceYear !== null) {
    return {
      kind: 'evidence_fallback',
      startYear: evidenceYear,
      endYear: evidenceYear,
      inheritedFromEventSlug: evidenceSlug ?? null,
    };
  }

  return {
    kind: 'unknown',
    startYear: null,
    endYear: null,
    inheritedFromEventSlug: null,
  };
};

/** Canonical event slug associated with a relationship, if any. */
export const getAssociatedEventSlug = (
  graph: KnowledgeGraph,
  relationship: KnowledgeGraphRelationship
): string | null => {
  const entityById = new Map(
    graph.entities.map((entity) => [entity.id, entity])
  );
  const eventEndpoint = [relationship.source, relationship.target]
    .map((id) => entityById.get(id))
    .find((entity) => entity?.type === 'event' && entity.event_slug);
  return (
    eventEndpoint?.event_slug ?? relationship.evidence[0]?.event_slug ?? null
  );
};

export const getRelationshipStartYear = (
  graph: KnowledgeGraph,
  relationship: KnowledgeGraphRelationship
): number | null => resolveRelationshipPeriod(graph, relationship).startYear;

/**
 * Period filtering uses overlap semantics over the filter window
 * [minYear, maxYear]: a relationship matches when its own valid-time range
 * intersects the window. When the relationship has no explicit `valid_time`,
 * the inherited associated-event year is used as a coarse point approximation
 * (see `resolveRelationshipPeriod`). Open or missing ends collapse to the
 * known endpoint as a conservative point approximation — the frontend cannot
 * prove an ongoing or unknown end. Relationships with no temporal
 * information at all never match an active period filter.
 */
export const relationshipMatchesPeriod = (
  graph: KnowledgeGraph,
  relationship: KnowledgeGraphRelationship,
  minYear: number | null,
  maxYear: number | null
): boolean => {
  if (minYear === null && maxYear === null) return true;
  const period = resolveRelationshipPeriod(graph, relationship);
  if (period.startYear === null && period.endYear === null) return false;
  const start = period.startYear ?? period.endYear;
  const end = period.endYear ?? period.startYear;
  if (start === null || end === null) return false;
  if (minYear !== null && end < minYear) return false;
  if (maxYear !== null && start > maxYear) return false;
  return true;
};

/**
 * Evidence mode distinguishes claim-linked evidence (traceable to a structured
 * claim inside the canonical event) from direct-source evidence (traceable to
 * the source only). An explicit backend-exported `evidence_mode` wins; the
 * mode is otherwise derived from the presence of `claim_id`.
 */
export const getEvidenceMode = (
  evidence: KnowledgeGraphEvidence
): KnowledgeGraphEvidenceMode => {
  if (evidence.evidence_mode === 'claim_linked') return 'claim_linked';
  if (evidence.evidence_mode === 'direct_source') return 'direct_source';
  return evidence.claim_id ? 'claim_linked' : 'direct_source';
};

/** Whether the evidence assessment was produced by an automated pipeline. */
export const isAutomatedAssessment = (
  evidence: KnowledgeGraphEvidence
): boolean =>
  evidence.reviewer_type !== undefined && evidence.reviewer_type !== 'human';

/**
 * Human-review statuses ordered by how much attention they demand; used to
 * collapse several review records into one headline status.
 */
const HUMAN_REVIEW_SEVERITY: Record<string, number> = {
  disagrees: 5,
  proposes_correction: 4,
  requests_research: 3,
  completed: 2,
  agrees: 2,
  not_reviewed: 1,
};

const mostSevereReviewStatus = (statuses: string[]): string => {
  let best = 'not_reviewed';
  for (const status of statuses) {
    if (
      (HUMAN_REVIEW_SEVERITY[status] ?? 2) >= (HUMAN_REVIEW_SEVERITY[best] ?? 1)
    ) {
      best = status;
    }
  }
  return best;
};

/** Reviews targeting one evidence entry; reviews without an index apply to all. */
export const getEvidenceHumanReviews = (
  relationship: KnowledgeGraphRelationship,
  evidenceIndex: number
) =>
  (relationship.human_reviews ?? []).filter(
    (review) =>
      review.status !== 'not_reviewed' &&
      (review.evidence_index === undefined ||
        review.evidence_index === evidenceIndex)
  );

/**
 * Human-review workflow state for one evidence entry. An explicit
 * backend-exported per-entry `human_review_status` wins; otherwise the state
 * is derived from the relationship-level `human_reviews` records (schema v3+).
 * `not_reviewed` means no human review has been recorded.
 */
export const getHumanReviewStatus = (
  evidence: KnowledgeGraphEvidence,
  relationship?: KnowledgeGraphRelationship,
  evidenceIndex?: number
): string => {
  if (evidence.human_review_status) return evidence.human_review_status;
  if (relationship && evidenceIndex !== undefined) {
    const reviews = getEvidenceHumanReviews(relationship, evidenceIndex);
    if (reviews.length > 0) {
      return mostSevereReviewStatus(reviews.map((review) => review.status));
    }
  }
  return 'not_reviewed';
};

/** Headline human-review state for a whole relationship. */
export const getRelationshipHumanReviewStatus = (
  relationship: KnowledgeGraphRelationship
): string => {
  const reviews = (relationship.human_reviews ?? []).filter(
    (review) => review.status !== 'not_reviewed'
  );
  if (reviews.length === 0) return 'not_reviewed';
  return mostSevereReviewStatus(reviews.map((review) => review.status));
};

export const filterRelationships = (
  graph: KnowledgeGraph,
  filters: KnowledgeGraphFilters
): KnowledgeGraphRelationship[] =>
  graph.relationships.filter(
    (relationship) =>
      (filters.relationshipType === 'all' ||
        relationship.type === filters.relationshipType) &&
      (filters.status === 'all' || relationship.status === filters.status) &&
      relationshipMatchesPeriod(
        graph,
        relationship,
        filters.minYear,
        filters.maxYear
      )
  );

export const getEntityById = (
  graph: KnowledgeGraph,
  id: string | null
): KnowledgeGraphEntity | undefined =>
  id ? graph.entities.find((entity) => entity.id === id) : undefined;

export const getIncidentRelationships = (
  relationships: KnowledgeGraphRelationship[],
  entityId: string
): KnowledgeGraphRelationship[] =>
  relationships.filter(
    (relationship) =>
      relationship.source === entityId || relationship.target === entityId
  );

export const getCounterpartyId = (
  relationship: KnowledgeGraphRelationship,
  entityId: string
): string =>
  relationship.source === entityId ? relationship.target : relationship.source;

export const getRelationshipDirection = (
  relationship: KnowledgeGraphRelationship,
  entityId: string
): 'outgoing' | 'incoming' =>
  relationship.source === entityId ? 'outgoing' : 'incoming';

interface SourceIndexEntry {
  title?: unknown;
  name?: unknown;
  label?: unknown;
  url?: unknown;
  verification?: unknown;
  source_type?: unknown;
}

export const getSourceIndexEntry = (
  graph: KnowledgeGraph,
  sourceId: string
): SourceIndexEntry | null => {
  const index = graph.source_index;
  let entry: unknown;
  if (isRecord(index)) entry = index[sourceId];
  if (!entry && Array.isArray(index)) {
    entry = index.find((value) => isRecord(value) && value.id === sourceId);
  }
  return isRecord(entry) ? (entry as SourceIndexEntry) : null;
};

export const getSourceLabel = (
  graph: KnowledgeGraph,
  sourceId: string
): string => {
  const source = getSourceIndexEntry(graph, sourceId);
  if (source) {
    for (const value of [source.title, source.name, source.label, source.url]) {
      if (typeof value === 'string' && value.trim()) return value;
    }
  }
  return sourceId;
};

/**
 * Source-registry verification lifecycle state (e.g. `content_accessed`,
 * `pending`). Returns null when the source is unknown or carries no
 * verification state.
 */
export const getSourceVerification = (
  graph: KnowledgeGraph,
  sourceId: string
): string | null => {
  const verification = getSourceIndexEntry(graph, sourceId)?.verification;
  return typeof verification === 'string' && verification.trim()
    ? verification
    : null;
};

/** Source-registry type (e.g. `primary`, `secondary`, `archival`). */
export const getSourceType = (
  graph: KnowledgeGraph,
  sourceId: string
): string | null => {
  const sourceType = getSourceIndexEntry(graph, sourceId)?.source_type;
  return typeof sourceType === 'string' && sourceType.trim()
    ? sourceType
    : null;
};

export const RELATIONSHIP_STATUS_PRESENTATION: Record<
  KnowledgeGraphRelationshipStatus,
  { icon: string; dasharray?: string; badgeClass: string }
> = {
  supported: { icon: '✓', badgeClass: 'badge-success' },
  partial: { icon: '◐', dasharray: '8 5', badgeClass: 'badge-warning' },
  disputed: { icon: '!', dasharray: '3 5', badgeClass: 'badge-error' },
  traditional: {
    icon: '✦',
    dasharray: '11 4 2 4',
    badgeClass: 'badge-info',
  },
  unresolved: { icon: '?', dasharray: '1 6', badgeClass: 'badge-neutral' },
};

export const relationshipStatusPresentation = (
  status: KnowledgeGraphRelationshipStatus
) =>
  RELATIONSHIP_STATUS_PRESENTATION[status] ??
  RELATIONSHIP_STATUS_PRESENTATION.unresolved;
