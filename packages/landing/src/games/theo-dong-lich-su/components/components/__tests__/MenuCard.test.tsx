import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { MenuCard } from '../MenuCard';

describe('MenuCard', () => {
  it('renders the ready state and fires all actions', () => {
    const onStart = vi.fn();
    const onBrowse = vi.fn();
    const onShowInstructions = vi.fn();
    render(
      <AppProviders>
        <MenuCard
          onStart={onStart}
          onBrowse={onBrowse}
          onShowInstructions={onShowInstructions}
        />
      </AppProviders>
    );

    expect(screen.getByText('Sẵn sàng chưa?')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Bắt đầu chơi' }));
    fireEvent.click(screen.getByRole('button', { name: 'Xem dòng thời gian' }));
    fireEvent.click(screen.getByRole('button', { name: 'Xem hướng dẫn' }));
    expect(onStart).toHaveBeenCalledOnce();
    expect(onBrowse).toHaveBeenCalledOnce();
    expect(onShowInstructions).toHaveBeenCalledOnce();
  });
});
