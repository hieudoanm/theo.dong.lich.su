import Link from 'next/link';
import type { NextPage } from 'next';

const NotFoundPage: NextPage = () => (
  <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
    <p className="text-primary font-mono text-sm font-semibold">404</p>
    <h1 className="font-display mt-3 text-4xl font-bold">
      Trang này chưa xuất hiện trong dòng lịch sử
    </h1>
    <p className="text-base-content/65 mt-4 text-sm">
      Hãy quay lại trang chủ hoặc bắt đầu một lượt chơi mới.
    </p>
    <div className="mt-6 flex gap-3">
      <Link href="/" className="btn btn-soft">
        Trang chủ
      </Link>
      <Link href="/play" className="btn btn-primary">
        Chơi ngay
      </Link>
    </div>
  </main>
);

export default NotFoundPage;
