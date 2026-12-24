'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import type { FC, ReactNode } from 'react';

export const ScrollContainer: FC<{ children: ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div ref={ref} className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      {children}
    </div>
  );
};

ScrollContainer.displayName = 'ScrollContainer';
