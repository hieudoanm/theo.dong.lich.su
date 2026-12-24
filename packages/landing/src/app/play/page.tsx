import type { Metadata, NextPage } from 'next';
import { TheoDongLichSu } from '@/games/theo-dong-lich-su';

export const metadata: Metadata = {
  title: 'Chơi',
  description:
    'Đặt các sự kiện lịch sử Việt Nam vào đúng vị trí trên dòng thời gian.',
};

const PlayPage: NextPage = () => <TheoDongLichSu />;

export default PlayPage;
