import Link from 'next/link';
import type { FC } from 'react';
import { BrandMark } from './BrandMark';
import { ThemeToggle } from './ThemeToggle';

export const SiteHeader: FC = () => (
  <header className="border-base-300 bg-base-100 sticky top-0 z-40 shrink-0 border-b">
    <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-4">
      <Link
        href="/"
        className="flex items-center gap-2.5 font-semibold"
        aria-label="Theo Dòng Lịch Sử — trang chủ"
      >
        <BrandMark size={32} decorative />
        <span className="font-display hidden sm:inline">Theo Dòng Lịch Sử</span>
      </Link>
      <nav
        className="ml-auto flex items-center gap-1 text-sm"
        aria-label="Điều hướng chính"
      >
        <Link href="/eras" className="btn btn-ghost btn-sm">
          Thời đại
        </Link>
        <Link href="/play" className="btn btn-primary btn-sm">
          Chơi
        </Link>
        <ThemeToggle />
      </nav>
    </div>
  </header>
);

SiteHeader.displayName = 'SiteHeader';
