import Link from 'next/link';
import type { Metadata, NextPage } from 'next';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import { ERAS, getEventsForEra } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Các thời đại',
  description: 'Khám phá lịch sử Việt Nam qua các thời đại lớn.',
};

const ErasPage: NextPage = () => (
  <main className="mx-auto w-full max-w-6xl px-4 py-12">
    <header className="mb-10 max-w-2xl">
      <h1 className="font-display m-0 text-4xl font-bold">Các thời đại</h1>
      <p className="text-base-content/65 mt-3 text-sm leading-6">
        {ERAS.length} giai đoạn lớn từ thời tiền sử đến đổi mới và hội nhập.
      </p>
    </header>

    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {ERAS.map((era) => {
        const count = getEventsForEra(era.slug).length;
        return (
          <Link
            key={era.slug}
            href={`/eras/${era.slug}`}
            className="card border-base-300 bg-base-100 hover:border-primary group border transition-colors"
          >
            <div className="card-body">
              <p className="text-primary font-mono text-xs font-semibold tabular-nums">
                {formatYear(era.start_year)} — {formatYear(era.end_year)}
              </p>
              <h2 className="card-title font-display group-hover:text-primary text-xl transition-colors">
                {era.title}
              </h2>
              <p className="text-base-content/65 text-sm leading-6">
                {era.summary}
              </p>
              <p className="text-base-content/65 mt-2 font-mono text-xs tabular-nums">
                {count} sự kiện
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  </main>
);

export default ErasPage;
