import rawKnowledgeGraph from '@/data/vietnam-knowledge-graph.json';
import type { KnowledgeGraph } from './types';

export const KNOWLEDGE_GRAPH = rawKnowledgeGraph as unknown as KnowledgeGraph;
