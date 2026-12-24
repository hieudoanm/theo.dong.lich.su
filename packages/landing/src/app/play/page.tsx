import type { Metadata, NextPage } from 'next';
import { TheoDongLichSu } from '@/games/theo-dong-lich-su';
import viMessages from '@/i18n/languages/vi.json';

export const metadata: Metadata = {
  title: viMessages.metadata.playTitle,
  description: viMessages.metadata.shortDescription,
};

const PlayPage: NextPage = () => <TheoDongLichSu />;

export default PlayPage;
