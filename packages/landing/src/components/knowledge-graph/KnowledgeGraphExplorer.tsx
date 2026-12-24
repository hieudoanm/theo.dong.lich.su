'use client';

import { motion } from 'motion/react';
import { useMemo, useState, type FC } from 'react';
import { useI18n } from '@/i18n';
import {
  entityTypeLabel,
  relationshipStatusLabel,
} from '@/lib/knowledge-graph/i18n';
import type { KnowledgeGraph } from '@/lib/knowledge-graph/types';
import {
  EMPTY_GRAPH_FILTERS,
  RELATIONSHIP_STATUSES,
  filterEntities,
  filterRelationships,
  getEntityById,
  getEntityTypes,
  getIncidentRelationships,
  getRelationshipTypes,
  relationshipStatusPresentation,
  type KnowledgeGraphFilters,
} from '@/lib/knowledge-graph/utils';
import { GraphFilters } from './GraphFilters';
import { GraphInspector } from './GraphInspector';
import { GraphNeighborhood } from './GraphNeighborhood';

const ease = [0.22, 1, 0.36, 1] as const;

interface KnowledgeGraphExplorerProps {
  graph: KnowledgeGraph;
}

export const KnowledgeGraphExplorer: FC<KnowledgeGraphExplorerProps> = ({
  graph,
}) => {
  const { messages, t } = useI18n();
  const [filters, setFilters] =
    useState<KnowledgeGraphFilters>(EMPTY_GRAPH_FILTERS);
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [selectedRelationshipId, setSelectedRelationshipId] = useState<
    string | null
  >(null);

  const entityTypes = useMemo(() => getEntityTypes(graph), [graph]);
  const relationshipTypes = useMemo(() => getRelationshipTypes(graph), [graph]);
  const visibleEntities = useMemo(
    () => filterEntities(graph, filters),
    [graph, filters]
  );
  const visibleRelationships = useMemo(
    () => filterRelationships(graph, filters),
    [graph, filters]
  );
  const selectedEntity = getEntityById(graph, selectedEntityId) ?? null;
  const neighborhoodRelationships = useMemo(
    () =>
      selectedEntity
        ? getIncidentRelationships(visibleRelationships, selectedEntity.id)
        : [],
    [visibleRelationships, selectedEntity]
  );
  const selectedRelationship =
    neighborhoodRelationships.find(
      (relationship) => relationship.id === selectedRelationshipId
    ) ?? null;

  const selectEntity = (entityId: string) => {
    setSelectedEntityId(entityId);
    setSelectedRelationshipId(null);
  };

  const resetFilters = () => setFilters(EMPTY_GRAPH_FILTERS);

  const entityTypeCounts = entityTypes.map((type) => ({
    type,
    count: graph.entities.filter((entity) => entity.type === type).length,
  }));
  const statusCounts = RELATIONSHIP_STATUSES.map((status) => ({
    status,
    count: graph.relationships.filter(
      (relationship) => relationship.status === status
    ).length,
  })).filter(({ count }) => count > 0);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10">
      <motion.header
        className="mb-8 max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease }}
      >
        <p className="text-primary font-mono text-xs font-semibold tracking-wide uppercase">
          {t('graph.eyebrow')}
        </p>
        <h1 className="font-display mt-2 text-4xl font-bold">
          {t('graph.title')}
        </h1>
        <p className="text-base-content/65 mt-3 text-sm leading-6">
          {t('graph.description')}
        </p>
      </motion.header>

      {graph.entities.length === 0 ? (
        <section className="card border-base-300 bg-base-100 border border-dashed">
          <div className="card-body items-center p-10 text-center">
            <h2 className="text-xl font-semibold">
              {t('graph.emptyGraphTitle')}
            </h2>
            <p className="text-base-content/65 max-w-xl text-sm leading-6">
              {t('graph.emptyGraphBody')}
            </p>
          </div>
        </section>
      ) : (
        <div className="grid gap-5">
          <section
            aria-label={t('graph.overviewTitle')}
            className="grid gap-3 sm:grid-cols-3"
          >
            <div className="stat border-base-300 bg-base-100 rounded-box border">
              <div className="stat-title">{t('graph.entities')}</div>
              <div className="stat-value text-primary text-3xl">
                {graph.entities.length}
              </div>
            </div>
            <div className="stat border-base-300 bg-base-100 rounded-box border">
              <div className="stat-title">{t('graph.relationships')}</div>
              <div className="stat-value text-primary text-3xl">
                {graph.relationships.length}
              </div>
            </div>
            <div className="stat border-base-300 bg-base-100 rounded-box border">
              <div className="stat-title">{t('graph.visibleResults')}</div>
              <div className="stat-value text-primary text-3xl">
                {visibleEntities.length}
              </div>
            </div>
          </section>

          <GraphFilters
            filters={filters}
            entityTypes={entityTypes}
            relationshipTypes={relationshipTypes}
            onChange={setFilters}
            onReset={resetFilters}
          />

          <div className="grid gap-5 lg:grid-cols-[19rem_minmax(0,1fr)_21rem]">
            <section
              className="card border-base-300 bg-base-100 h-fit border"
              aria-labelledby="graph-entities-heading"
            >
              <div className="card-body gap-3 p-4">
                <div>
                  <h2 id="graph-entities-heading" className="font-semibold">
                    {t('graph.entityBrowserTitle')}
                  </h2>
                  <p className="text-base-content/60 text-xs">
                    {t('graph.entityBrowserCount', {
                      count: visibleEntities.length,
                    })}
                  </p>
                </div>
                {visibleEntities.length === 0 ? (
                  <div className="border-base-300 rounded-box border border-dashed p-5 text-center">
                    <h3 className="font-semibold">
                      {t('graph.noEntitiesTitle')}
                    </h3>
                    <p className="text-base-content/65 mt-2 text-sm">
                      {t('graph.noEntitiesBody')}
                    </p>
                  </div>
                ) : (
                  <ul className="menu max-h-[34rem] gap-1 overflow-y-auto p-0">
                    {visibleEntities.map((entity) => {
                      const selected = entity.id === selectedEntityId;
                      return (
                        <li key={entity.id}>
                          <button
                            type="button"
                            className={`h-auto w-full justify-start rounded-lg px-3 py-2 text-left ${
                              selected ? 'bg-primary text-primary-content' : ''
                            }`}
                            aria-pressed={selected}
                            aria-label={t('graph.selectEntity', {
                              name: entity.name,
                            })}
                            onClick={() => selectEntity(entity.id)}
                          >
                            <span className="block w-full">
                              <span className="block font-medium">
                                {entity.name}
                              </span>
                              <span
                                className={`mt-1 block text-xs ${
                                  selected
                                    ? 'text-primary-content/75'
                                    : 'text-base-content/60'
                                }`}
                              >
                                {entityTypeLabel(messages, entity.type)}
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </section>

            {selectedEntity ? (
              <GraphNeighborhood
                graph={graph}
                selectedEntity={selectedEntity}
                relationships={neighborhoodRelationships}
                selectedRelationshipId={selectedRelationship?.id ?? null}
                onSelectEntity={selectEntity}
                onSelectRelationship={setSelectedRelationshipId}
              />
            ) : (
              <section
                className="card border-base-300 bg-base-100 border"
                aria-labelledby="graph-overview-heading"
              >
                <div className="card-body gap-5 p-5">
                  <div>
                    <h2
                      id="graph-overview-heading"
                      className="text-lg font-semibold"
                    >
                      {t('graph.overviewTitle')}
                    </h2>
                    <p className="text-base-content/65 mt-2 text-sm leading-6">
                      {t('graph.overviewBody')}
                    </p>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="border-base-300 rounded-box border p-4">
                      <h3 className="text-sm font-semibold">
                        {t('graph.entityTypesTitle')}
                      </h3>
                      <ul className="mt-3 grid gap-2">
                        {entityTypeCounts.map(({ type, count }) => (
                          <li
                            key={type}
                            className="flex items-center justify-between gap-3 text-sm"
                          >
                            <span>{entityTypeLabel(messages, type)}</span>
                            <span className="badge badge-outline">{count}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="border-base-300 rounded-box border p-4">
                      <h3 className="text-sm font-semibold">
                        {t('graph.statusesTitle')}
                      </h3>
                      <ul className="mt-3 grid gap-2">
                        {statusCounts.map(({ status, count }) => {
                          const presentation =
                            relationshipStatusPresentation(status);
                          return (
                            <li
                              key={status}
                              className="flex items-center justify-between gap-3 text-sm"
                            >
                              <span className="flex items-center gap-2">
                                <span aria-hidden="true" className="font-bold">
                                  {presentation.icon}
                                </span>
                                {relationshipStatusLabel(messages, status)}
                              </span>
                              <span className="badge badge-outline">
                                {count}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                  <div className="border-base-300 bg-base-200/50 rounded-box border border-dashed p-6 text-center">
                    <h3 className="font-semibold">
                      {t('graph.noSelectionTitle')}
                    </h3>
                    <p className="text-base-content/65 mx-auto mt-2 max-w-xl text-sm leading-6">
                      {t('graph.noSelectionBody')}
                    </p>
                  </div>
                </div>
              </section>
            )}

            <GraphInspector
              graph={graph}
              selectedEntity={selectedEntity}
              selectedRelationship={selectedRelationship}
              relationshipCount={neighborhoodRelationships.length}
            />
          </div>
        </div>
      )}
    </main>
  );
};

KnowledgeGraphExplorer.displayName = 'KnowledgeGraphExplorer';
