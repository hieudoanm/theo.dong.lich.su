import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ErrorPage from '@/app/error';
import { AppProviders } from '@/components/AppProviders';

const makeError = (digest?: string) =>
  Object.assign(new Error('boom'), digest ? { digest } : {});

describe('ErrorPage', () => {
  it('renders title, body and retry button', () => {
    const reset = vi.fn();
    render(
      <AppProviders>
        <ErrorPage error={makeError()} reset={reset} />
      </AppProviders>
    );
    expect(
      screen.getByRole('heading', { name: 'Đã có lỗi xảy ra' })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Thử lại' }));
    expect(reset).toHaveBeenCalledTimes(1);
  });

  it('shows the error digest when present', () => {
    render(
      <AppProviders>
        <ErrorPage error={makeError('abc123')} reset={() => undefined} />
      </AppProviders>
    );
    expect(screen.getByText(/abc123/)).toBeInTheDocument();
  });

  it('hides the digest line when absent', () => {
    render(
      <AppProviders>
        <ErrorPage error={makeError()} reset={() => undefined} />
      </AppProviders>
    );
    expect(screen.queryByText(/Mã lỗi/)).toBeNull();
  });
});
