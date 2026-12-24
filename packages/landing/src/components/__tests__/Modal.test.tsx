import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { Modal } from '@/components/Modal';

const renderModal = (ui: React.ReactElement) =>
  render(<AppProviders>{ui}</AppProviders>);

describe('Modal', () => {
  it('renders title, children and close button', () => {
    const onClose = vi.fn();
    renderModal(
      <Modal title="Tiêu đề" onClose={onClose}>
        <p>Nội dung</p>
      </Modal>
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Nội dung')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Đóng' }));
    expect(onClose).toHaveBeenCalled();
  });

  it('closes on Escape', () => {
    const onClose = vi.fn();
    renderModal(
      <Modal title="T" onClose={onClose}>
        <button type="button">inside</button>
      </Modal>
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('traps Tab focus inside the panel', () => {
    renderModal(
      <Modal title="T">
        <button type="button">first</button>
        <button type="button">last</button>
      </Modal>
    );
    const panel = screen.getByRole('dialog');
    const buttons = screen.getAllByRole('button');
    buttons[buttons.length - 1].focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(document.activeElement).toBe(buttons[0]);
    expect(panel).toBeInTheDocument();
  });

  it('renders without onClose (no close button)', () => {
    renderModal(
      <Modal title="T">
        <p>x</p>
      </Modal>
    );
    expect(screen.queryByRole('button', { name: 'Đóng' })).toBeNull();
  });
});
