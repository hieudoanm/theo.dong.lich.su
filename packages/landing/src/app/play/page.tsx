import type { Metadata } from 'next';
import { TheoDongLichSu } from '@/games/theo-dong-lich-su';
import viMessages from '@/i18n/languages/vi.json';

export const metadata: Metadata = {
  title: viMessages.metadata.playTitle,
  description: viMessages.metadata.shortDescription,
};

const PlayPage = () => <TheoDongLichSu />;

export default PlayPage;
