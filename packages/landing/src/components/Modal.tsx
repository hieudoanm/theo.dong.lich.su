'use client';

import { FC, PropsWithChildren, useEffect, useId, useRef } from 'react';

interface ModalProps {
  title: string;
  onClose?: () => void;
  size?: 'md' | 'lg' | 'xl';
  className?: string;
  bodyClassName?: string;
}

const sizeClasses = {
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-5xl',
};

const focusableSelector =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const Modal: FC<PropsWithChildren<ModalProps>> = ({
  title,
  onClose,
  size = 'md',
  className = '',
  bodyClassName,
  children,
}) => {
  const titleId = useId();
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    panelRef.current?.focus();

    return () => {
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose?.();
        return;
      }
      if (event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(focusableSelector)
      ).filter((element) => !element.hasAttribute('disabled'));
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (active === panel || !panel.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      onWheel={(event) => event.stopPropagation()}
      onTouchMove={(event) => event.stopPropagation()}
    >
      <div
        aria-hidden="true"
        className="bg-base-content/45 absolute inset-0"
        onClick={onClose}
      />
      <section
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`bg-base-100 border-base-300 relative flex max-h-full w-full flex-col overflow-hidden rounded-2xl border outline-none ${sizeClasses[size]} ${className}`}
      >
        <header className="border-base-300 flex shrink-0 items-center justify-between gap-3 border-b px-4 py-3">
          <h2 id={titleId} className="font-display text-xl font-bold">
            {title}
          </h2>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="btn btn-ghost btn-sm btn-square"
            >
              ×
            </button>
          )}
        </header>
        <div className={`min-h-0 flex-1 ${bodyClassName ?? 'overflow-y-auto'}`}>
          {children}
        </div>
      </section>
    </div>
  );
};

Modal.displayName = 'Modal';
