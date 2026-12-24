import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ErasPageContent } from '@/app/eras/ErasPageContent';
import { AppProviders } from '@/components/AppProviders';
import { ERAS } from '@/lib/content';

describe('ErasPageContent', () => {
  it('renders all era cards', () => {
    render(
      <AppProviders>
        <ErasPageContent />
      </AppProviders>
    );
    expect(
      screen.getByRole('heading', { name: 'Các thời đại' })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(ERAS.length);
  });
});
