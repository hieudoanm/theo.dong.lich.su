import type { FC } from 'react';

const Loading: FC = () => (
  <main className="flex min-h-[50vh] items-center justify-center px-4">
    <div className="flex items-center gap-3" role="status" aria-live="polite">
      <span className="loading loading-spinner loading-md text-primary" />
      <span className="text-sm font-medium">Đang tải trang…</span>
    </div>
  </main>
);

export default Loading;
