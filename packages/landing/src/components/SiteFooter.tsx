import type { FC } from 'react';

export const SiteFooter: FC = () => (
  <footer className="border-base-300 shrink-0 border-t py-6">
    <div className="text-base-content/65 mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 text-xs">
      <span>© 2026 Theo Dòng Lịch Sử</span>
    </div>
  </footer>
);

SiteFooter.displayName = 'SiteFooter';
