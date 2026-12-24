import { describe, expect, it } from 'vitest';
import { graphFixture } from '@/app/graph/__tests__/graph-test-data';
import type {
  KnowledgeGraphEvidence,
  KnowledgeGraphRelationship,
} from '@/lib/knowledge-graph/types';
import {
  getAssociatedEventSlug,
  getEvidenceMode,
  getHumanReviewStatus,
  getRelationshipHumanReviewStatus,
  getRelationshipStartYear,
  getSourceVerification,
  isAutomatedAssessment,
  relationshipMatchesPeriod,
  resolveRelationshipPeriod,
} from '@/lib/knowledge-graph/utils';

const rel = (id: string): KnowledgeGraphRelationship => {
  const found = graphFixture.relationships.find((r) => r.id === id);
  if (!found) throw new Error(`missing fixture relationship ${id}`);
  return found;
};

describe('getEvidenceMode', () => {
  it('derives claim-linked mode from claim_id presence', () => {
    expect(getEvidenceMode(rel('rel-supported').evidence[0])).toBe(
      'claim_linked'
    );
  });

  it('derives direct-source mode when no claim_id exists', () => {
    expect(getEvidenceMode(rel('rel-traditional').evidence[0])).toBe(
      'direct_source'
    );
  });

  it('honours an explicit backend-exported evidence_mode', () => {
    const evidence: KnowledgeGraphEvidence = {
      event_slug: 'vn-hai-ba-trung-40',
      source_id: 'src-hhs-nahf-038',
      claim_id: 'some-claim',
      evidence_mode: 'direct_source',
      assessment_status: 'supports',
    };
    expect(getEvidenceMode(evidence)).toBe('direct_source');
  });
});

describe('assessment provenance helpers', () => {
  it('marks automated reviewer types as automated', () => {
    expect(isAutomatedAssessment(rel('rel-supported').evidence[0])).toBe(true);
    expect(isAutomatedAssessment(rel('rel-disputed').evidence[0])).toBe(false);
  });

  it('treats missing reviewer type as non-automated', () => {
    const evidence: KnowledgeGraphEvidence = {
      event_slug: 'e',
      source_id: 's',
      assessment_status: 'partial',
    };
    expect(isAutomatedAssessment(evidence)).toBe(false);
  });

  it('defaults human review status to not_reviewed', () => {
    expect(
      getHumanReviewStatus(
        rel('rel-supported').evidence[0],
        rel('rel-supported'),
        0
      )
    ).toBe('not_reviewed');
  });

  it('derives evidence human review status from relationship-level reviews', () => {
    expect(
      getHumanReviewStatus(
        rel('rel-disputed').evidence[0],
        rel('rel-disputed'),
        1
      )
    ).toBe('agrees');
    expect(getRelationshipHumanReviewStatus(rel('rel-disputed'))).toBe(
      'agrees'
    );
    expect(getRelationshipHumanReviewStatus(rel('rel-supported'))).toBe(
      'not_reviewed'
    );
  });

  it('ignores reviews targeting other evidence entries', () => {
    expect(
      getHumanReviewStatus(
        rel('rel-disputed').evidence[0],
        rel('rel-disputed'),
        2
      )
    ).toBe('not_reviewed');
  });
});

describe('getSourceVerification', () => {
  it('reads the verification lifecycle state from the source index', () => {
    expect(getSourceVerification(graphFixture, 'src-hhs-nahf-038')).toBe(
      'content_accessed'
    );
    expect(getSourceVerification(graphFixture, 'src-local-tradition')).toBe(
      'pending'
    );
  });

  it('returns null for unknown sources', () => {
    expect(getSourceVerification(graphFixture, 'src-missing')).toBeNull();
  });
});

describe('resolveRelationshipPeriod', () => {
  it('uses explicit valid time when present', () => {
    const period = resolveRelationshipPeriod(
      graphFixture,
      rel('rel-supported')
    );
    expect(period.kind).toBe('explicit');
    expect(period.startYear).toBe(40);
    expect(period.endYear).toBe(43);
    expect(period.inheritedFromEventSlug).toBeNull();
  });

  it('falls back to the event endpoint year without claiming explicit time', () => {
    const period = resolveRelationshipPeriod(
      graphFixture,
      rel('rel-traditional')
    );
    expect(period.kind).toBe('event_endpoint');
    expect(period.startYear).toBe(40);
    expect(period.inheritedFromEventSlug).toBe('vn-hai-ba-trung-40');
  });

  it('falls back to the evidence event year when no endpoint event exists', () => {
    const orphan: KnowledgeGraphRelationship = {
      ...rel('rel-disputed'),
      valid_time: null,
      source: 'person-trung-trac',
      target: 'polity-dong-han',
    };
    const period = resolveRelationshipPeriod(graphFixture, orphan);
    expect(period.kind).toBe('evidence_fallback');
    expect(period.startYear).toBe(40);
    expect(period.inheritedFromEventSlug).toBe('vn-hai-ba-trung-40');
  });

  it('reports unknown when no temporal information exists', () => {
    const timeless: KnowledgeGraphRelationship = {
      ...rel('rel-disputed'),
      valid_time: null,
      evidence: [],
    };
    const period = resolveRelationshipPeriod(graphFixture, timeless);
    expect(period.kind).toBe('unknown');
    expect(period.startYear).toBeNull();
    expect(relationshipMatchesPeriod(graphFixture, timeless, 40, 50)).toBe(
      false
    );
    expect(relationshipMatchesPeriod(graphFixture, timeless, null, null)).toBe(
      true
    );
  });

  it('keeps getRelationshipStartYear as a coarse compatibility shim', () => {
    expect(getRelationshipStartYear(graphFixture, rel('rel-supported'))).toBe(
      40
    );
  });
});

describe('relationshipMatchesPeriod overlap semantics', () => {
  it('matches relationships spanning the window even when they start before it', () => {
    expect(
      relationshipMatchesPeriod(graphFixture, rel('rel-supported'), 41, 42)
    ).toBe(true);
  });

  it('excludes relationships ending before the window', () => {
    expect(
      relationshipMatchesPeriod(graphFixture, rel('rel-supported'), 44, null)
    ).toBe(false);
  });

  it('excludes relationships starting after the window', () => {
    expect(
      relationshipMatchesPeriod(graphFixture, rel('rel-disputed'), null, 41)
    ).toBe(false);
  });

  it('treats open-ended ranges as overlapping later windows', () => {
    expect(
      relationshipMatchesPeriod(graphFixture, rel('rel-partial'), 100, 200)
    ).toBe(false);
    expect(
      relationshipMatchesPeriod(graphFixture, rel('rel-partial'), 43, 43)
    ).toBe(true);
  });

  it('matches everything when no window is set', () => {
    expect(
      relationshipMatchesPeriod(graphFixture, rel('rel-disputed'), null, null)
    ).toBe(true);
  });
});

describe('getAssociatedEventSlug', () => {
  it('prefers the event endpoint slug', () => {
    expect(getAssociatedEventSlug(graphFixture, rel('rel-supported'))).toBe(
      'vn-hai-ba-trung-40'
    );
  });

  it('falls back to the evidence event slug', () => {
    const orphan: KnowledgeGraphRelationship = {
      ...rel('rel-disputed'),
      valid_time: null,
    };
    expect(getAssociatedEventSlug(graphFixture, orphan)).toBe(
      'vn-hai-ba-trung-40'
    );
  });
});
