import Link from 'next/link';
import type { Metadata, NextPage } from 'next';
import { notFound } from 'next/navigation';
import { CATEGORY_LABELS } from '@/games/theo-dong-lich-su/data/categories';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import { ERAS, getEra, getEventsForEra } from '@/lib/content';

export const dynamicParams = false;

export const generateStaticParams = () =>
  ERAS.map((era) => ({ slug: era.slug }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;
  const era = getEra(slug);
  if (!era) return {};
  return {
    title: era.title,
    description: era.summary,
  };
};

const EraPage: NextPage<{
  params: Promise<{ slug: string }>;
}> = async ({ params }) => {
  const { slug } = await params;
  const era = getEra(slug);
  if (!era) notFound();

  const events = getEventsForEra(era.slug);

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-12">
      <nav className="breadcrumbs mb-6 text-xs" aria-label="Đường dẫn">
        <ul>
          <li>
            <Link href="/eras">Thời đại</Link>
          </li>
          <li>{era.title}</li>
        </ul>
      </nav>

      <header className="mb-10">
        <p className="text-primary font-mono text-sm font-semibold tabular-nums">
          {formatYear(era.start_year)} — {formatYear(era.end_year)}
        </p>
        <h1 className="font-display mt-2 text-4xl font-bold">{era.title}</h1>
        <p className="text-base-content/65 mt-4 max-w-2xl text-sm leading-6">
          {era.summary}
        </p>
      </header>

      <section
        className="relative flex flex-col gap-4 pl-6"
        aria-label={`Sự kiện thời ${era.title}`}
      >
        <div className="bg-primary/25 absolute top-1 bottom-1 left-1.5 w-px" />
        {events.map((event) => (
          <Link
            key={event.slug}
            href={`/events/${event.slug}`}
            className="group relative block"
          >
            <span className="bg-primary ring-base-100 absolute top-4 -left-[1.35rem] h-3 w-3 rounded-full ring-4" />
            <article className="card border-base-300 bg-base-100 group-hover:border-primary border transition-colors">
              <div className="card-body gap-2 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <p className="text-primary font-mono text-xs font-semibold tabular-nums">
                        {formatYear(event.year)}
                      </p>
                      <p className="text-base-content/65 text-xs">
                        {event.tags
                          .map((tag) => CATEGORY_LABELS[tag])
                          .join(' · ')}
                      </p>
                    </div>
                    <h2 className="font-display group-hover:text-primary mt-1 text-lg font-bold transition-colors">
                      {event.title}
                    </h2>
                  </div>
                </div>
                <p className="text-base-content/65 text-sm leading-6">
                  {event.summary}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </section>
    </main>
  );
};

export default EraPage;
