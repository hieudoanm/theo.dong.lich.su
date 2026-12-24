import type { Metadata, NextPage } from 'next';
import viMessages from '@/i18n/languages/vi.json';
import { ErasPageContent } from './ErasPageContent';

export const metadata: Metadata = {
  title: viMessages.metadata.erasTitle,
  description: viMessages.metadata.erasDescription,
};

const ErasPage: NextPage = () => <ErasPageContent />;

export default ErasPage;
