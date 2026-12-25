import type { KnowledgeGraph } from '@/lib/knowledge-graph/types';

export const graphFixture: KnowledgeGraph = {
  schema_version: 'knowledge-graph/v1',
  graph_id: 'test-graph',
  entities: [
    {
      id: 'person-trung-trac',
      type: 'person',
      name: 'Trưng Trắc',
      name_variants: ['徵側'],
      description: 'Nữ lãnh đạo khởi nghĩa năm 40.',
      identity_status: 'approved',
    },
    {
      id: 'person-ma-vien',
      type: 'person',
      name: 'Mã Viện',
      name_variants: ['Ma Yuan'],
      description: 'Tướng Đông Hán.',
      identity_status: 'approved',
    },
    {
      id: 'event-hai-ba-trung',
      type: 'event',
      name: 'Khởi nghĩa Hai Bà Trưng',
      name_variants: [],
      description: 'Thực thể sự kiện chuẩn.',
      identity_status: 'approved',
      event_slug: 'vn-hai-ba-trung-40',
    },
    {
      id: 'place-me-linh',
      type: 'place',
      name: 'Mê Linh',
      name_variants: [],
      description: 'Nơi khởi phát khởi nghĩa.',
      identity_status: 'approved',
    },
    {
      id: 'polity-dong-han',
      type: 'polity',
      name: 'Nhà Đông Hán',
      name_variants: ['Eastern Han'],
      description: 'Triều đại đô hộ.',
      identity_status: 'approved',
    },
    {
      id: 'person-nguyen-hue',
      type: 'person',
      name: 'Nguyễn Huệ',
      name_variants: ['Quang Trung'],
      description: 'Hoàng đế Quang Trung.',
      identity_status: 'provisional',
    },
  ],
  relationships: [
    {
      id: 'rel-supported',
      source: 'person-trung-trac',
      type: 'participated_in',
      target: 'event-hai-ba-trung',
      valid_time: {
        start: { year: 40 },
        end: { year: 43 },
        precision: 'year',
        certainty: 'established',
        calendar: 'gregorian',
      },
      evidence: [
        {
          event_slug: 'vn-hai-ba-trung-40',
          source_id: 'src-hhs-nahf-038',
          claim_id: 'uprising-leadership',
          assessment_status: 'supports',
          locator: 'Hậu Hán thư, truyện Nam Man',
          note: 'Trưng Trắc được nêu là lãnh đạo.',
          reviewer: 'devin-cli',
          reviewer_type: 'automated',
          assessed_at: '2026-12-25',
        },
      ],
      status: 'supported',
      notes: 'Quan hệ tham gia có bằng chứng trực tiếp.',
    },
    {
      id: 'rel-traditional',
      source: 'event-hai-ba-trung',
      type: 'occurred_at',
      target: 'place-me-linh',
      valid_time: null,
      evidence: [
        {
          event_slug: 'vn-hai-ba-trung-40',
          source_id: 'src-local-tradition',
          assessment_status: 'partial',
          note: 'Địa danh được giữ trong truyền thống địa phương.',
        },
      ],
      status: 'traditional',
      notes: 'Vị trí theo truyền thống.',
    },
    {
      id: 'rel-disputed',
      source: 'person-trung-trac',
      type: 'fought_against',
      target: 'polity-dong-han',
      valid_time: {
        start: { year: 42 },
        end: { year: 43 },
        precision: 'year',
        certainty: 'disputed',
        calendar: 'gregorian',
      },
      evidence: [
        {
          event_slug: 'vn-hai-ba-trung-40',
          source_id: 'src-hhs-nahf-038',
          assessment_status: 'contradicts',
        },
      ],
      status: 'disputed',
      notes: 'Phạm vi đối kháng còn tranh cãi.',
    },
    {
      id: 'rel-partial',
      source: 'person-ma-vien',
      type: 'participated_in',
      target: 'event-hai-ba-trung',
      valid_time: {
        start: { year: 43 },
        end: null,
        precision: 'year',
        certainty: 'uncertain',
        calendar: 'gregorian',
      },
      evidence: [
        {
          event_slug: 'vn-hai-ba-trung-40',
          source_id: 'src-hhs-nahf-038',
          assessment_status: 'cannot_assess',
        },
      ],
      status: 'partial',
      notes: 'Vai trò cụ thể chỉ được bằng chứng hỗ trợ một phần.',
    },
    {
      id: 'rel-unresolved',
      source: 'event-hai-ba-trung',
      type: 'led_by',
      target: 'person-ma-vien',
      valid_time: {
        start: { year: 43 },
        end: null,
        precision: 'year',
        certainty: 'uncertain',
        calendar: 'gregorian',
      },
      evidence: [
        {
          event_slug: 'vn-hai-ba-trung-40',
          source_id: 'src-hhs-nahf-038',
          assessment_status: 'cannot_assess',
        },
      ],
      status: 'unresolved',
      notes: 'Cấu trúc chỉ huy chưa được giải quyết.',
    },
  ],
  event_index: {
    'vn-hai-ba-trung-40': { year: 40, entity_id: 'event-hai-ba-trung' },
  },
  source_index: {
    'src-hhs-nahf-038': { title: 'Hậu Hán thư' },
    'src-local-tradition': { title: 'Tư liệu truyền thống Mê Linh' },
  },
  stats: {},
};

export const emptyGraphFixture: KnowledgeGraph = {
  ...graphFixture,
  entities: [],
  relationships: [],
};
