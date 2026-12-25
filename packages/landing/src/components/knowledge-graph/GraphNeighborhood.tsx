'use client';

import { useMemo, useState, type FC, type KeyboardEvent } from 'react';
import { useI18n } from '@/i18n';
import {
  entityTypeLabel,
  relationshipStatusLabel,
  relationshipTypeLabel,
} from '@/lib/knowledge-graph/i18n';
import type {
  KnowledgeGraph,
  KnowledgeGraphEntity,
  KnowledgeGraphRelationship,
} from '@/lib/knowledge-graph/types';
import {
  RELATIONSHIP_STATUSES,
  getCounterpartyId,
  getEntityById,
  relationshipStatusPresentation,
} from '@/lib/knowledge-graph/utils';

const WIDTH = 760;
const HEIGHT = 520;
const CENTER_X = WIDTH / 2;
const CENTER_Y = HEIGHT / 2;
const RADIUS_X = 260;
const RADIUS_Y = 170;

interface GraphNeighborhoodProps {
  graph: KnowledgeGraph;
  selectedEntity: KnowledgeGraphEntity;
  relationships: KnowledgeGraphRelationship[];
  selectedRelationshipId: string | null;
  onSelectEntity: (entityId: string) => void;
  onSelectRelationship: (relationshipId: string) => void;
}

interface ViewTransform {
  scale: number;
  x: number;
  y: number;
}

const initialTransform: ViewTransform = { scale: 1, x: 0, y: 0 };

const truncate = (value: string, length = 22): string =>
  value.length > length ? `${value.slice(0, length - 1)}…` : value;

const keyboardActivate = (event: KeyboardEvent, action: () => void) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  action();
};

const EntityNode: FC<{
  entity: KnowledgeGraphEntity;
  x: number;
  y: number;
  label: string;
  typeLabel: string;
  selected?: boolean;
  onSelect: () => void;
}> = ({ entity, x, y, label, typeLabel, selected = false, onSelect }) => (
  <g
    transform={`translate(${x} ${y})`}
    role="button"
    tabIndex={0}
    aria-label={label}
    aria-pressed={selected}
    className="cursor-pointer outline-none"
    onClick={onSelect}
    onKeyDown={(event) => keyboardActivate(event, onSelect)}
  >
    <title>{entity.name}</title>
    {entity.type === 'event' ? (
      <polygon
        points="0,-25 25,0 0,25 -25,0"
        className={
          selected
            ? 'fill-primary stroke-primary-focus'
            : 'fill-base-100 stroke-base-content/60'
        }
        strokeWidth={selected ? 4 : 2}
      />
    ) : entity.type === 'place' ? (
      <rect
        x="-23"
        y="-23"
        width="46"
        height="46"
        rx="7"
        className={
          selected
            ? 'fill-primary stroke-primary-focus'
            : 'fill-base-100 stroke-base-content/60'
        }
        strokeWidth={selected ? 4 : 2}
      />
    ) : (
      <circle
        r="24"
        className={
          selected
            ? 'fill-primary stroke-primary-focus'
            : 'fill-base-100 stroke-base-content/60'
        }
        strokeWidth={selected ? 4 : 2}
      />
    )}
    <text
      y="42"
      textAnchor="middle"
      className="fill-base-content text-[13px] font-semibold"
    >
      {truncate(entity.name)}
    </text>
    <text
      y="58"
      textAnchor="middle"
      className="fill-base-content/65 text-[11px]"
    >
      {typeLabel}
    </text>
  </g>
);

export const GraphNeighborhood: FC<GraphNeighborhoodProps> = ({
  graph,
  selectedEntity,
  relationships,
  selectedRelationshipId,
  onSelectEntity,
  onSelectRelationship,
}) => {
  const { messages, t } = useI18n();
  const [transform, setTransform] = useState<ViewTransform>(initialTransform);

  const neighborIds = useMemo(
    () => [
      ...new Set(
        relationships.map((relationship) =>
          getCounterpartyId(relationship, selectedEntity.id)
        )
      ),
    ],
    [relationships, selectedEntity.id]
  );

  const positions = useMemo(() => {
    const nextPositions = new Map<string, { x: number; y: number }>();
    neighborIds.forEach((id, index) => {
      const angle =
        neighborIds.length === 1
          ? 0
          : -Math.PI / 2 + (index * Math.PI * 2) / neighborIds.length;
      nextPositions.set(id, {
        x: CENTER_X + Math.cos(angle) * RADIUS_X,
        y: CENTER_Y + Math.sin(angle) * RADIUS_Y,
      });
    });
    nextPositions.set(selectedEntity.id, { x: CENTER_X, y: CENTER_Y });
    return nextPositions;
  }, [neighborIds, selectedEntity.id]);

  const pairCounts = useMemo(() => {
    const counts = new Map<string, number>();
    relationships.forEach((relationship) => {
      const key = [relationship.source, relationship.target].sort().join('::');
      counts.set(key, (counts.get(key) ?? 0) + 1);
    });
    return counts;
  }, [relationships]);

  const pairSeen = new Map<string, number>();
  const zoomPercentage = Math.round(transform.scale * 100);
  const panBy = (x: number, y: number) =>
    setTransform((current) => ({
      ...current,
      x: current.x + x,
      y: current.y + y,
    }));
  const zoomBy = (amount: number) =>
    setTransform((current) => ({
      ...current,
      scale: Math.min(2.4, Math.max(0.55, current.scale + amount)),
    }));

  return (
    <section
      className="card border-base-300 bg-base-100 border"
      aria-labelledby="graph-neighborhood-heading"
    >
      <div className="card-body gap-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2
              id="graph-neighborhood-heading"
              className="text-lg font-semibold"
            >
              {t('graph.neighborhoodTitle', { name: selectedEntity.name })}
            </h2>
            <p className="text-base-content/65 text-sm">
              {t('graph.neighborhoodDescription')}
            </p>
          </div>
          <div
            className="flex flex-wrap items-center gap-1"
            aria-label={t('graph.canvasControls')}
          >
            <button
              type="button"
              className="btn btn-outline btn-xs"
              aria-label={t('graph.zoomOut')}
              onClick={() => zoomBy(-0.2)}
            >
              −
            </button>
            <span className="px-1 font-mono text-xs" aria-live="polite">
              {zoomPercentage}%
            </span>
            <button
              type="button"
              className="btn btn-outline btn-xs"
              aria-label={t('graph.zoomIn')}
              onClick={() => zoomBy(0.2)}
            >
              +
            </button>
            <button
              type="button"
              className="btn btn-outline btn-xs"
              aria-label={t('graph.panLeft')}
              onClick={() => panBy(32, 0)}
            >
              ←
            </button>
            <button
              type="button"
              className="btn btn-outline btn-xs"
              aria-label={t('graph.panRight')}
              onClick={() => panBy(-32, 0)}
            >
              →
            </button>
            <button
              type="button"
              className="btn btn-outline btn-xs"
              aria-label={t('graph.panUp')}
              onClick={() => panBy(0, 32)}
            >
              ↑
            </button>
            <button
              type="button"
              className="btn btn-outline btn-xs"
              aria-label={t('graph.panDown')}
              onClick={() => panBy(0, -32)}
            >
              ↓
            </button>
            <button
              type="button"
              className="btn btn-outline btn-xs"
              aria-label={t('graph.resetView')}
              onClick={() => setTransform(initialTransform)}
            >
              {t('graph.reset')}
            </button>
          </div>
        </div>

        <div
          className="flex flex-wrap gap-3"
          aria-label={t('graph.statusLegend')}
        >
          {RELATIONSHIP_STATUSES.map((status) => {
            const presentation = relationshipStatusPresentation(status);
            return (
              <span key={status} className="badge badge-outline gap-1">
                <span aria-hidden="true">{presentation.icon}</span>
                {relationshipStatusLabel(messages, status)}
              </span>
            );
          })}
        </div>

        {relationships.length === 0 ? (
          <div className="border-base-300 bg-base-200/50 rounded-box border border-dashed p-8 text-center">
            <h3 className="font-semibold">{t('graph.noRelationshipsTitle')}</h3>
            <p className="text-base-content/65 mt-2 text-sm">
              {t('graph.noRelationshipsBody')}
            </p>
          </div>
        ) : (
          <>
            <div className="border-base-300 bg-base-200/35 overflow-hidden rounded-xl border">
              <svg
                viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                className="h-[28rem] w-full"
                role="group"
                aria-label={t('graph.neighborhoodCanvas', {
                  name: selectedEntity.name,
                })}
              >
                <defs>
                  <marker
                    id="knowledge-graph-arrow"
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="4"
                    orient="auto"
                  >
                    <path d="M0,0 L8,4 L0,8 z" fill="currentColor" />
                  </marker>
                </defs>
                <g
                  transform={`translate(${transform.x} ${transform.y}) scale(${transform.scale})`}
                >
                  {relationships.map((relationship) => {
                    const sourcePosition = positions.get(relationship.source);
                    const targetPosition = positions.get(relationship.target);
                    if (!sourcePosition || !targetPosition) return null;
                    const pairKey = [relationship.source, relationship.target]
                      .sort()
                      .join('::');
                    const seen = pairSeen.get(pairKey) ?? 0;
                    pairSeen.set(pairKey, seen + 1);
                    const count = pairCounts.get(pairKey) ?? 1;
                    const offset = (seen - (count - 1) / 2) * 28;
                    const midX = (sourcePosition.x + targetPosition.x) / 2;
                    const midY = (sourcePosition.y + targetPosition.y) / 2;
                    const dx = targetPosition.x - sourcePosition.x;
                    const dy = targetPosition.y - sourcePosition.y;
                    const length = Math.max(Math.hypot(dx, dy), 1);
                    const trim = Math.min(32, length / 3);
                    const startX = sourcePosition.x + (dx / length) * trim;
                    const startY = sourcePosition.y + (dy / length) * trim;
                    const endX = targetPosition.x - (dx / length) * trim;
                    const endY = targetPosition.y - (dy / length) * trim;
                    const controlX = midX + (-dy / length) * offset;
                    const controlY = midY + (dx / length) * offset;
                    const presentation = relationshipStatusPresentation(
                      relationship.status
                    );
                    const source = getEntityById(graph, relationship.source);
                    const target = getEntityById(graph, relationship.target);
                    const actionLabel = t('graph.selectRelationship', {
                      type: relationshipTypeLabel(messages, relationship.type),
                      source: source?.name ?? relationship.source,
                      target: target?.name ?? relationship.target,
                      status: relationshipStatusLabel(
                        messages,
                        relationship.status
                      ),
                    });
                    const selected = relationship.id === selectedRelationshipId;
                    return (
                      <g
                        key={relationship.id}
                        role="button"
                        tabIndex={0}
                        aria-label={actionLabel}
                        aria-pressed={selected}
                        className="cursor-pointer outline-none"
                        onClick={() => onSelectRelationship(relationship.id)}
                        onKeyDown={(event) =>
                          keyboardActivate(event, () =>
                            onSelectRelationship(relationship.id)
                          )
                        }
                      >
                        <path
                          d={`M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`}
                          fill="none"
                          stroke="transparent"
                          strokeWidth="18"
                        />
                        <path
                          d={`M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`}
                          fill="none"
                          className={
                            selected
                              ? 'stroke-primary'
                              : 'stroke-base-content/70'
                          }
                          strokeWidth={selected ? 4.5 : 2.5}
                          strokeDasharray={presentation.dasharray}
                          markerEnd="url(#knowledge-graph-arrow)"
                        />
                        <g
                          transform={`translate(${controlX} ${controlY})`}
                          aria-hidden="true"
                        >
                          <circle
                            r="12"
                            className="fill-base-100 stroke-base-content/50"
                          />
                          <text
                            y="5"
                            textAnchor="middle"
                            className="fill-base-content text-[13px] font-bold"
                          >
                            {presentation.icon}
                          </text>
                        </g>
                      </g>
                    );
                  })}

                  {neighborIds.map((id) => {
                    const entity = getEntityById(graph, id);
                    const position = positions.get(id);
                    if (!entity || !position) return null;
                    return (
                      <EntityNode
                        key={id}
                        entity={entity}
                        x={position.x}
                        y={position.y}
                        label={t('graph.selectEntity', { name: entity.name })}
                        typeLabel={entityTypeLabel(messages, entity.type)}
                        onSelect={() => onSelectEntity(id)}
                      />
                    );
                  })}
                  <EntityNode
                    entity={selectedEntity}
                    x={CENTER_X}
                    y={CENTER_Y}
                    label={t('graph.selectedEntity', {
                      name: selectedEntity.name,
                    })}
                    typeLabel={entityTypeLabel(messages, selectedEntity.type)}
                    selected
                    onSelect={() => onSelectEntity(selectedEntity.id)}
                  />
                </g>
              </svg>
            </div>

            <div>
              <h3 className="text-sm font-semibold">
                {t('graph.relationshipListTitle')}
              </h3>
              <ul className="mt-3 grid gap-2">
                {relationships.map((relationship) => {
                  const source = getEntityById(graph, relationship.source);
                  const target = getEntityById(graph, relationship.target);
                  const presentation = relationshipStatusPresentation(
                    relationship.status
                  );
                  const selected = relationship.id === selectedRelationshipId;
                  return (
                    <li key={relationship.id}>
                      <button
                        type="button"
                        className={`btn h-auto w-full justify-start py-2 text-left ${
                          selected ? 'btn-primary' : 'btn-soft'
                        }`}
                        aria-pressed={selected}
                        onClick={() => onSelectRelationship(relationship.id)}
                      >
                        <span aria-hidden="true" className="font-bold">
                          {presentation.icon}
                        </span>
                        <span>
                          {relationshipTypeLabel(messages, relationship.type)}:{' '}
                          {source?.name ?? relationship.source} →{' '}
                          {target?.name ?? relationship.target}
                        </span>
                        <span className="badge badge-outline ml-auto">
                          {relationshipStatusLabel(
                            messages,
                            relationship.status
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

GraphNeighborhood.displayName = 'GraphNeighborhood';
