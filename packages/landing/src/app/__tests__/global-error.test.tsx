import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import GlobalError from '@/app/global-error';

describe('GlobalError', () => {
  it('renders a self-contained html document', () => {
    const html = renderToStaticMarkup(
      <GlobalError error={new Error('boom')} reset={() => undefined} />
    );
    expect(html).toContain('<html');
    expect(html).toContain('Đã có lỗi xảy ra');
    expect(html).toContain('Try again');
  });

  it('includes the digest when present', () => {
    const error = Object.assign(new Error('boom'), { digest: 'xyz' });
    const html = renderToStaticMarkup(
      <GlobalError error={error} reset={() => undefined} />
    );
    expect(html).toContain('xyz');
  });
});
