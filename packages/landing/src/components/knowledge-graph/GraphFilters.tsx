'use client';

import type { FC } from 'react';
import { useI18n } from '@/i18n';
import {
  entityTypeLabel,
  relationshipStatusLabel,
  relationshipTypeLabel,
} from '@/lib/knowledge-graph/i18n';
import {
  RELATIONSHIP_STATUSES,
  type KnowledgeGraphFilters,
} from '@/lib/knowledge-graph/utils';

interface GraphFiltersProps {
  filters: KnowledgeGraphFilters;
  entityTypes: string[];
  relationshipTypes: string[];
  onChange: (filters: KnowledgeGraphFilters) => void;
  onReset: () => void;
}

const parseYearInput = (value: string): number | null => {
  if (!value.trim()) return null;
  const year = Number.parseInt(value, 10);
  return Number.isFinite(year) ? year : null;
};

export const GraphFilters: FC<GraphFiltersProps> = ({
  filters,
  entityTypes,
  relationshipTypes,
  onChange,
  onReset,
}) => {
  const { messages, t } = useI18n();
  const update = (patch: Partial<KnowledgeGraphFilters>) =>
    onChange({ ...filters, ...patch });

  return (
    <section
      className="card border-base-300 bg-base-100 border"
      aria-labelledby="graph-filter-heading"
    >
      <div className="card-body gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="graph-filter-heading" className="text-lg font-semibold">
            {t('graph.filtersTitle')}
          </h2>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onReset}
          >
            {t('graph.resetFilters')}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <label className="form-control w-full">
            <span className="label-text mb-1 font-medium">
              {t('graph.searchLabel')}
            </span>
            <input
              type="search"
              className="input input-bordered w-full"
              value={filters.query}
              placeholder={t('graph.searchPlaceholder')}
              onChange={(event) => update({ query: event.target.value })}
            />
          </label>

          <label className="form-control w-full">
            <span className="label-text mb-1 font-medium">
              {t('graph.entityTypeFilter')}
            </span>
            <select
              className="select select-bordered w-full"
              value={filters.entityType}
              onChange={(event) => update({ entityType: event.target.value })}
            >
              <option value="all">{t('graph.allEntityTypes')}</option>
              {entityTypes.map((type) => (
                <option key={type} value={type}>
                  {entityTypeLabel(messages, type)}
                </option>
              ))}
            </select>
          </label>

          <label className="form-control w-full">
            <span className="label-text mb-1 font-medium">
              {t('graph.relationshipTypeFilter')}
            </span>
            <select
              className="select select-bordered w-full"
              value={filters.relationshipType}
              onChange={(event) =>
                update({ relationshipType: event.target.value })
              }
            >
              <option value="all">{t('graph.allRelationshipTypes')}</option>
              {relationshipTypes.map((type) => (
                <option key={type} value={type}>
                  {relationshipTypeLabel(messages, type)}
                </option>
              ))}
            </select>
          </label>

          <label className="form-control w-full">
            <span className="label-text mb-1 font-medium">
              {t('graph.statusFilter')}
            </span>
            <select
              className="select select-bordered w-full"
              value={filters.status}
              onChange={(event) => update({ status: event.target.value })}
            >
              <option value="all">{t('graph.allStatuses')}</option>
              {RELATIONSHIP_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {relationshipStatusLabel(messages, status)}
                </option>
              ))}
            </select>
          </label>

          <label className="form-control w-full">
            <span className="label-text mb-1 font-medium">
              {t('graph.periodStart')}
            </span>
            <input
              type="number"
              inputMode="numeric"
              className="input input-bordered w-full"
              value={filters.minYear ?? ''}
              onChange={(event) =>
                update({ minYear: parseYearInput(event.target.value) })
              }
            />
          </label>

          <label className="form-control w-full">
            <span className="label-text mb-1 font-medium">
              {t('graph.periodEnd')}
            </span>
            <input
              type="number"
              inputMode="numeric"
              className="input input-bordered w-full"
              value={filters.maxYear ?? ''}
              aria-describedby="graph-period-filter-note"
              onChange={(event) =>
                update({ maxYear: parseYearInput(event.target.value) })
              }
            />
          </label>

          <p
            id="graph-period-filter-note"
            className="text-base-content/60 self-end text-xs leading-5 md:col-span-2 xl:col-span-1"
          >
            {t('graph.periodFilterNote')}
          </p>
        </div>
      </div>
    </section>
  );
};

GraphFilters.displayName = 'GraphFilters';
