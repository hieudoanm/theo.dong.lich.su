import type {
  KnowledgeGraph,
  KnowledgeGraphEntity,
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

export const getRelationshipStartYear = (
  graph: KnowledgeGraph,
  relationship: KnowledgeGraphRelationship
): number | null => {
  const explicitYear = readNumber(relationship.valid_time?.start?.year);
  if (explicitYear !== null) return explicitYear;

  const entityById = new Map(
    graph.entities.map((entity) => [entity.id, entity])
  );
  const eventEndpoint = [relationship.source, relationship.target]
    .map((id) => entityById.get(id))
    .find((entity) => entity?.type === 'event' && entity.event_slug);
  const endpointYear = getCanonicalEventYear(graph, eventEndpoint?.event_slug);
  if (endpointYear !== null) return endpointYear;

  return getCanonicalEventYear(graph, relationship.evidence[0]?.event_slug);
};

export const relationshipMatchesPeriod = (
  graph: KnowledgeGraph,
  relationship: KnowledgeGraphRelationship,
  minYear: number | null,
  maxYear: number | null
): boolean => {
  if (minYear === null && maxYear === null) return true;
  const startYear = getRelationshipStartYear(graph, relationship);
  if (startYear === null) return false;
  if (minYear !== null && startYear < minYear) return false;
  if (maxYear !== null && startYear > maxYear) return false;
  return true;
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
}

export const getSourceLabel = (
  graph: KnowledgeGraph,
  sourceId: string
): string => {
  const index = graph.source_index;
  let entry: unknown;
  if (isRecord(index)) entry = index[sourceId];
  if (!entry && Array.isArray(index)) {
    entry = index.find((value) => isRecord(value) && value.id === sourceId);
  }
  if (isRecord(entry)) {
    const source = entry as SourceIndexEntry;
    for (const value of [source.title, source.name, source.label, source.url]) {
      if (typeof value === 'string' && value.trim()) return value;
    }
  }
  return sourceId;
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
