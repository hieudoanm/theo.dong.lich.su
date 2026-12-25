import type { Metadata } from 'next';
import viMessages from '@/i18n/languages/vi.json';
import { GraphPageContent } from './GraphPageContent';

export const metadata: Metadata = {
  title: viMessages.metadata.graphTitle,
  description: viMessages.metadata.graphDescription,
};

const GraphPage = () => <GraphPageContent />;

export default GraphPage;
