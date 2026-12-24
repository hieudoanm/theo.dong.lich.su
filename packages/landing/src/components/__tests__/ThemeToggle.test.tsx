import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { ThemeToggle } from '@/components/ThemeToggle';

describe('ThemeToggle', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('dark'),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }))
    );
  });

  it('applies the stored theme on mount', () => {
    window.localStorage.setItem('theo-dong-lich-su:theme', 'theo-dark');
    render(
      <AppProviders>
        <ThemeToggle />
      </AppProviders>
    );
    expect(document.documentElement.dataset.theme).toBe('theo-dark');
  });

  it('falls back to the media query preference', () => {
    render(
      <AppProviders>
        <ThemeToggle />
      </AppProviders>
    );
    expect(document.documentElement.dataset.theme).toBe('theo-dark');
  });

  it('switches the theme on click', () => {
    window.localStorage.setItem('theo-dong-lich-su:theme', 'theo-light');
    render(
      <AppProviders>
        <ThemeToggle />
      </AppProviders>
    );
    const toggle = screen.getByRole('button', {
      name: 'Bật hoặc tắt giao diện tối',
    });
    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('theo-dark');
    expect(window.localStorage.getItem('theo-dong-lich-su:theme')).toBe(
      'theo-dark'
    );
    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('theo-light');
    expect(window.localStorage.getItem('theo-dong-lich-su:theme')).toBe(
      'theo-light'
    );
  });
});
