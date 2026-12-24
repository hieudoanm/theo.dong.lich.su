import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import RootLayout, { metadata } from '@/app/layout';

describe('RootLayout', () => {
  it('exposes Vietnamese canonical metadata', () => {
    expect(metadata.title).toBeTruthy();
    expect(metadata.description).toBeTruthy();
  });

  it('renders html shell with providers, header, scroll area and footer', () => {
    const html = renderToStaticMarkup(
      <RootLayout>
        <div>child content</div>
      </RootLayout>
    );
    expect(html).toContain('child content');
    expect(html).toContain('lang="vi"');
    expect(html).toContain('application/ld+json');
    expect(html).toContain('Theo Dòng Lịch Sử');
  });
});
