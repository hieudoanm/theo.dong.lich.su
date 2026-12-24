import { describe, expect, it } from 'vitest';
import PlayPage, { metadata } from '@/app/play/page';
import { TheoDongLichSu } from '@/games/theo-dong-lich-su';

const renderPlayPage = PlayPage as unknown as () => React.ReactElement;

describe('PlayPage', () => {
  it('exposes Vietnamese metadata', () => {
    expect(metadata.title).toBeTruthy();
    expect(metadata.description).toBeTruthy();
  });

  it('default export renders the game', () => {
    const element = renderPlayPage();
    expect(element.type).toBe(TheoDongLichSu);
  });
});
