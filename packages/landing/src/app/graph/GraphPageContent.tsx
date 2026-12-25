'use client';

import type { FC } from 'react';
import { KnowledgeGraphExplorer } from '@/components/knowledge-graph';
import { KNOWLEDGE_GRAPH } from '@/lib/knowledge-graph/data';

export const GraphPageContent: FC = () => (
  <KnowledgeGraphExplorer graph={KNOWLEDGE_GRAPH} />
);

GraphPageContent.displayName = 'GraphPageContent';
