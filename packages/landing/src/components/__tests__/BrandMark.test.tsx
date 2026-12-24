import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { BrandMark } from '@/components/BrandMark';

const renderMark = (ui: React.ReactElement) =>
  render(<AppProviders>{ui}</AppProviders>);

describe('BrandMark', () => {
  it('renders the logo variant with an accessible name', () => {
    renderMark(<BrandMark variant="logo" size={40} />);
    const img = screen.getByRole('img');
    expect(img.getAttribute('alt')).toContain('Theo Dòng Lịch Sử');
  });

  it('renders decorative without alt text', () => {
    const { container } = renderMark(<BrandMark decorative size={24} />);
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('alt', '');
    expect(img).toHaveAttribute('aria-hidden', 'true');
  });
});
