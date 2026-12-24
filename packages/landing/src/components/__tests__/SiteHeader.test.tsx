import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { SiteHeader } from '@/components/SiteHeader';

describe('SiteHeader', () => {
  it('renders brand, nav links and toggles', () => {
    render(
      <AppProviders>
        <SiteHeader />
      </AppProviders>
    );
    expect(
      screen.getByRole('link', { name: /Theo Dòng Lịch Sử/ })
    ).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Thời đại' })).toHaveAttribute(
      'href',
      '/eras'
    );
    expect(screen.getByRole('link', { name: 'Đồ thị' })).toHaveAttribute(
      'href',
      '/graph'
    );
    expect(screen.getByRole('link', { name: 'Chơi' })).toHaveAttribute(
      'href',
      '/play'
    );
    expect(
      screen.getByRole('button', { name: 'Ngôn ngữ: Tiếng Việt' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Bật hoặc tắt giao diện tối' })
    ).toBeInTheDocument();
  });
});
