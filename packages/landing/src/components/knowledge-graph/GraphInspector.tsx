'use client';

import Link from 'next/link';
import type { FC } from 'react';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import { useI18n } from '@/i18n';
import {
  dateCertaintyLabel,
  datePrecisionLabel,
  entityTypeLabel,
  evidenceModeLabel,
  evidenceStatusLabel,
  humanReviewStatusLabel,
  identityStatusLabel,
  relationshipStatusLabel,
  relationshipTypeLabel,
  reviewerTypeLabel,
  sourceVerificationLabel,
} from '@/lib/knowledge-graph/i18n';
import type {
  KnowledgeGraph,
  KnowledgeGraphEntity,
  KnowledgeGraphRelationship,
} from '@/lib/knowledge-graph/types';
import {
  getAssociatedEventSlug,
  getCanonicalEventYear,
  getEntityById,
  getEvidenceMode,
  getHumanReviewStatus,
  getSourceLabel,
  getSourceVerification,
  isAutomatedAssessment,
  relationshipStatusPresentation,
  resolveRelationshipPeriod,
} from '@/lib/knowledge-graph/utils';

interface GraphInspectorProps {
  graph: KnowledgeGraph;
  selectedEntity: KnowledgeGraphEntity | null;
  selectedRelationship: KnowledgeGraphRelationship | null;
  relationshipCount: number;
}

const datePointText = (
  point: { year?: number; month?: number; day?: number } | null | undefined,
  language: 'vi' | 'en'
): string | null => {
  if (!point?.year) return null;
  const year = formatYear(point.year, language);
  if (!point.month) return year;
  const month = String(point.month).padStart(2, '0');
  if (!point.day) return `${month}/${year}`;
  return `${String(point.day).padStart(2, '0')}/${month}/${year}`;
};

export const GraphInspector: FC<GraphInspectorProps> = ({
  graph,
  selectedEntity,
  selectedRelationship,
  relationshipCount,
}) => {
  const { language, messages, t } = useI18n();

  if (selectedRelationship) {
    const source = getEntityById(graph, selectedRelationship.source);
    const target = getEntityById(graph, selectedRelationship.target);
    const presentation = relationshipStatusPresentation(
      selectedRelationship.status
    );
    const start = datePointText(
      selectedRelationship.valid_time?.start,
      language
    );
    const end = datePointText(selectedRelationship.valid_time?.end, language);
    const period = resolveRelationshipPeriod(graph, selectedRelationship);
    const associatedEventSlug = getAssociatedEventSlug(
      graph,
      selectedRelationship
    );
    const associatedEventYear = getCanonicalEventYear(
      graph,
      associatedEventSlug ?? undefined
    );

    return (
      <aside
        className="card border-base-300 bg-base-100 h-fit border lg:sticky lg:top-20"
        aria-labelledby="graph-inspector-heading"
      >
        <div className="card-body gap-4 p-5">
          <div>
            <p className="text-base-content/60 text-xs font-semibold tracking-wide uppercase">
              {t('graph.inspectorRelationshipEyebrow')}
            </p>
            <h2 id="graph-inspector-heading" className="mt-1 text-xl font-bold">
              {relationshipTypeLabel(messages, selectedRelationship.type)}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className={`badge ${presentation.badgeClass} gap-1`}>
              <span aria-hidden="true">{presentation.icon}</span>
              {relationshipStatusLabel(messages, selectedRelationship.status)}
            </span>
            <span className="badge badge-outline">
              {t('graph.directionalClaim')}
            </span>
          </div>

          <dl className="grid gap-3 text-sm">
            <div>
              <dt className="font-semibold">{t('graph.direction')}</dt>
              <dd className="text-base-content/75 mt-1">
                {source?.name ?? selectedRelationship.source} →{' '}
                {target?.name ?? selectedRelationship.target}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{t('graph.validTime')}</dt>
              <dd className="text-base-content/75 mt-1">
                {start || end
                  ? `${start ?? t('graph.unknown')} — ${end ?? t('graph.unknown')}`
                  : t('graph.validTimeInherited')}
              </dd>
              {selectedRelationship.valid_time && (
                <dd className="text-base-content/55 mt-1 text-xs">
                  {[
                    selectedRelationship.valid_time.precision
                      ? `${t('graph.precisionLabel')}: ${datePrecisionLabel(messages, selectedRelationship.valid_time.precision)}`
                      : null,
                    selectedRelationship.valid_time.certainty
                      ? `${t('graph.certaintyLabel')}: ${dateCertaintyLabel(messages, selectedRelationship.valid_time.certainty)}`
                      : null,
                    selectedRelationship.valid_time.calendar
                      ? `${t('graph.calendarLabel')}: ${selectedRelationship.valid_time.calendar}`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </dd>
              )}
              {!start && !end && period.inheritedFromEventSlug && (
                <dd className="text-base-content/55 mt-1 text-xs">
                  {t('graph.periodInheritedFromEvent', {
                    year:
                      period.startYear !== null
                        ? formatYear(period.startYear, language)
                        : t('graph.unknown'),
                  })}
                </dd>
              )}
            </div>
            <div>
              <dt className="font-semibold">
                {t('graph.associatedEventPeriod')}
              </dt>
              <dd className="text-base-content/75 mt-1">
                {associatedEventSlug ? (
                  <>
                    <Link
                      className="link link-primary"
                      href={`/events/${associatedEventSlug}/`}
                    >
                      {associatedEventSlug}
                    </Link>{' '}
                    <span className="text-base-content/55 text-xs">
                      (
                      {associatedEventYear !== null
                        ? formatYear(associatedEventYear, language)
                        : t('graph.unknown')}
                      )
                    </span>
                  </>
                ) : (
                  t('graph.noAssociatedEvent')
                )}
              </dd>
              <dd className="text-base-content/55 mt-1 text-xs">
                {t('graph.associatedEventPeriodNote')}
              </dd>
            </div>
            {selectedRelationship.notes && (
              <div>
                <dt className="font-semibold">{t('graph.notes')}</dt>
                <dd className="text-base-content/75 mt-1 leading-6">
                  {selectedRelationship.notes}
                </dd>
              </div>
            )}
          </dl>

          <section aria-labelledby="graph-evidence-heading">
            <h3 id="graph-evidence-heading" className="text-sm font-semibold">
              {t('graph.evidenceTitle')}
            </h3>
            <p className="text-base-content/60 mt-1 text-xs leading-5">
              {t('graph.evidenceTransparencyNote')}
            </p>
            {selectedRelationship.evidence.length === 0 ? (
              <p className="text-base-content/65 mt-3 text-sm">
                {t('graph.noEvidence')}
              </p>
            ) : (
              <ul className="mt-3 grid gap-3">
                {selectedRelationship.evidence.map((evidence, index) => {
                  const evidenceMode = getEvidenceMode(evidence);
                  const automated = isAutomatedAssessment(evidence);
                  const humanReviewStatus = getHumanReviewStatus(
                    evidence,
                    selectedRelationship,
                    index + 1
                  );
                  const sourceVerification = getSourceVerification(
                    graph,
                    evidence.source_id
                  );
                  return (
                    <li
                      key={`${evidence.event_slug}-${evidence.source_id}-${evidence.claim_id ?? index}`}
                      className="border-base-300 rounded-box border p-3 text-sm"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="badge badge-outline">
                          {t('graph.evidenceAssessment')}:{' '}
                          {evidenceStatusLabel(
                            messages,
                            evidence.assessment_status
                          )}
                        </span>
                        <span
                          className={`badge gap-1 ${
                            evidenceMode === 'claim_linked'
                              ? 'badge-primary badge-outline'
                              : 'badge-outline'
                          }`}
                        >
                          {evidenceModeLabel(messages, evidenceMode)}
                        </span>
                        <span
                          className={`badge gap-1 ${
                            evidence.reviewer_type === undefined
                              ? 'badge-neutral'
                              : automated
                                ? 'badge-warning'
                                : 'badge-success'
                          }`}
                        >
                          <span aria-hidden="true">
                            {evidence.reviewer_type === undefined
                              ? '?'
                              : automated
                                ? '⚙'
                                : '✍'}
                          </span>
                          {reviewerTypeLabel(messages, evidence.reviewer_type)}
                        </span>
                      </div>
                      <dl className="mt-3 grid gap-2">
                        <div>
                          <dt className="inline font-semibold">
                            {t('graph.canonicalEvent')}:
                          </dt>{' '}
                          <dd className="inline">
                            <Link
                              className="link link-primary"
                              href={`/events/${evidence.event_slug}/`}
                            >
                              {evidence.event_slug}
                            </Link>
                          </dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold">
                            {t('graph.source')}:
                          </dt>{' '}
                          <dd className="inline">
                            {getSourceLabel(graph, evidence.source_id)}{' '}
                            <span className="text-base-content/55 font-mono text-xs">
                              ({evidence.source_id})
                            </span>
                          </dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold">
                            {t('graph.sourceVerification')}:
                          </dt>{' '}
                          <dd className="inline">
                            <span
                              className={`badge badge-sm ${
                                sourceVerification === 'content_accessed' ||
                                sourceVerification === 'verified'
                                  ? 'badge-info badge-outline'
                                  : 'badge-outline'
                              }`}
                            >
                              {sourceVerificationLabel(
                                messages,
                                sourceVerification
                              )}
                            </span>
                          </dd>
                        </div>
                        {evidence.claim_id && (
                          <div>
                            <dt className="inline font-semibold">
                              {t('graph.claim')}:
                            </dt>{' '}
                            <dd className="inline font-mono text-xs">
                              {evidence.claim_id}
                            </dd>
                          </div>
                        )}
                        {evidence.locator && (
                          <div>
                            <dt className="inline font-semibold">
                              {t('graph.locator')}:
                            </dt>{' '}
                            <dd className="text-base-content/75 inline">
                              {evidence.locator}
                            </dd>
                          </div>
                        )}
                        {evidence.note && (
                          <div>
                            <dt className="inline font-semibold">
                              {t('graph.evidenceNote')}:
                            </dt>{' '}
                            <dd className="text-base-content/75 inline">
                              {evidence.note}
                            </dd>
                          </div>
                        )}
                        <div>
                          <dt className="inline font-semibold">
                            {t('graph.humanReview')}:
                          </dt>{' '}
                          <dd className="inline">
                            <span
                              className={`badge badge-sm ${
                                humanReviewStatus === 'not_reviewed'
                                  ? 'badge-warning badge-outline'
                                  : 'badge-success badge-outline'
                              }`}
                            >
                              {humanReviewStatusLabel(
                                messages,
                                humanReviewStatus
                              )}
                            </span>
                          </dd>
                        </div>
                        {(evidence.reviewer ||
                          evidence.reviewer_type ||
                          evidence.assessed_at) && (
                          <div>
                            <dt className="inline font-semibold">
                              {t('graph.assessmentProvenance')}:
                            </dt>{' '}
                            <dd className="text-base-content/75 inline">
                              {[
                                evidence.reviewer,
                                evidence.reviewer_type,
                                evidence.assessed_at,
                              ]
                                .filter(Boolean)
                                .join(' · ')}
                            </dd>
                          </div>
                        )}
                      </dl>
                      {automated && humanReviewStatus === 'not_reviewed' && (
                        <p className="text-warning mt-3 text-xs leading-5">
                          {t('graph.automatedProvenanceNotice')}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section aria-labelledby="graph-human-review-heading">
            <h3
              id="graph-human-review-heading"
              className="text-sm font-semibold"
            >
              {t('graph.humanReviewTitle')}
            </h3>
            {(selectedRelationship.human_reviews ?? []).filter(
              (review) => review.status !== 'not_reviewed'
            ).length === 0 ? (
              <p className="text-base-content/65 mt-2 text-sm">
                {t('graph.noHumanReview')}
              </p>
            ) : (
              <ul className="mt-3 grid gap-2">
                {(selectedRelationship.human_reviews ?? [])
                  .filter((review) => review.status !== 'not_reviewed')
                  .map((review, index) => (
                    <li
                      key={`${review.reviewer ?? 'reviewer'}-${review.reviewed_at ?? index}`}
                      className="border-base-300 rounded-box border p-3 text-sm"
                    >
                      <span
                        className={`badge badge-sm ${
                          review.status === 'disagrees' ||
                          review.status === 'proposes_correction'
                            ? 'badge-error badge-outline'
                            : review.status === 'requests_research'
                              ? 'badge-warning badge-outline'
                              : 'badge-success badge-outline'
                        }`}
                      >
                        {humanReviewStatusLabel(messages, review.status)}
                      </span>
                      <p className="text-base-content/70 mt-2 text-xs">
                        {[
                          review.reviewer,
                          review.reviewed_at,
                          review.evidence_index !== undefined
                            ? t('graph.reviewEvidenceIndex', {
                                index: review.evidence_index + 1,
                              })
                            : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                      {review.note && (
                        <p className="text-base-content/75 mt-1 text-xs leading-5">
                          {review.note}
                        </p>
                      )}
                    </li>
                  ))}
              </ul>
            )}
          </section>
        </div>
      </aside>
    );
  }

  if (selectedEntity) {
    return (
      <aside
        className="card border-base-300 bg-base-100 h-fit border lg:sticky lg:top-20"
        aria-labelledby="graph-inspector-heading"
      >
        <div className="card-body gap-4 p-5">
          <div>
            <p className="text-base-content/60 text-xs font-semibold tracking-wide uppercase">
              {t('graph.inspectorEntityEyebrow')}
            </p>
            <h2 id="graph-inspector-heading" className="mt-1 text-xl font-bold">
              {selectedEntity.name}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="badge badge-primary badge-outline">
              {entityTypeLabel(messages, selectedEntity.type)}
            </span>
            <span className="badge badge-outline">
              {t('graph.identityStatus')}:{' '}
              {identityStatusLabel(messages, selectedEntity.identity_status)}
            </span>
          </div>
          <p className="text-base-content/75 text-sm leading-6">
            {selectedEntity.description}
          </p>
          {selectedEntity.name_variants.length > 0 && (
            <div className="text-sm">
              <h3 className="font-semibold">{t('graph.nameVariants')}</h3>
              <p className="text-base-content/70 mt-1">
                {selectedEntity.name_variants.join(' · ')}
              </p>
            </div>
          )}
          <p className="text-base-content/65 text-sm">
            {t('graph.visibleRelationships', { count: relationshipCount })}
          </p>
          {selectedEntity.event_slug && (
            <Link
              href={`/events/${selectedEntity.event_slug}/`}
              className="btn btn-primary btn-sm w-fit"
            >
              {t('graph.openCanonicalEvent')}
            </Link>
          )}
          <p className="text-base-content/60 text-xs leading-5">
            {t('graph.selectEdgePrompt')}
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside
      className="card border-base-300 bg-base-100 h-fit border lg:sticky lg:top-20"
      aria-labelledby="graph-inspector-heading"
    >
      <div className="card-body p-5">
        <h2 id="graph-inspector-heading" className="text-lg font-semibold">
          {t('graph.inspectorEmptyTitle')}
        </h2>
        <p className="text-base-content/65 mt-2 text-sm leading-6">
          {t('graph.inspectorEmptyBody')}
        </p>
      </div>
    </aside>
  );
};

GraphInspector.displayName = 'GraphInspector';
