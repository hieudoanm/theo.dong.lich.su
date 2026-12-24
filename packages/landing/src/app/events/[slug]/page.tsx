import Link from 'next/link';
import type { Metadata, NextPage } from 'next';
import { notFound } from 'next/navigation';
import { CATEGORY_LABELS } from '@/games/theo-dong-lich-su/data/categories';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import { EVENTS, getAdjacentEvents, getEra, getEvent } from '@/lib/content';

export const dynamicParams = false;

export const generateStaticParams = () =>
  EVENTS.map((event) => ({ slug: event.slug }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return {};
  return {
    title: event.title,
    description: event.summary,
  };
};

const CERTAINTY_LABELS: Record<string, string> = {
  approximate: 'ước lượng',
  disputed: 'ước lượng, còn tranh cãi',
  traditional: 'truyền thuyết',
  uncertain: 'chưa chắc chắn',
};

const EventPage: NextPage<{
  params: Promise<{ slug: string }>;
}> = async ({ params }) => {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const era = getEra(event.era);
  const { previous, next } = getAdjacentEvents(event.slug);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <nav className="breadcrumbs mb-6 text-xs" aria-label="Đường dẫn">
        <ul>
          <li>
            <Link href="/eras">Thời đại</Link>
          </li>
          {era && (
            <li>
              <Link href={`/eras/${era.slug}`}>{era.title}</Link>
            </li>
          )}
          <li>{event.title}</li>
        </ul>
      </nav>

      <article className="card border-base-300 bg-base-100 border">
        <div className="card-body gap-6 p-6 sm:p-8">
          <header>
            <p className="text-primary font-mono text-sm font-semibold tabular-nums">
              {formatYear(event.year)}
            </p>
            <h1 className="font-display mt-2 text-4xl leading-tight font-bold">
              {event.title}
            </h1>
            <div className="text-base-content/65 mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {era && (
                <Link
                  href={`/eras/${era.slug}`}
                  className="link link-primary font-semibold"
                >
                  {era.title}
                </Link>
              )}
              <span>
                {event.tags.map((tag) => CATEGORY_LABELS[tag]).join(' · ')}
              </span>
            </div>
          </header>

          <p className="text-base-content/75 text-base leading-8">
            {event.summary}
          </p>

          {(event.status_note ||
            (event.date && event.date.certainty !== 'established')) && (
            <p className="text-base-content/55 border-base-300 border-l-2 pl-3 text-sm leading-6">
              {event.status_note ??
                `Niên đại chỉ mang tính ${CERTAINTY_LABELS[event.date?.certainty ?? ''] ?? 'chưa chắc chắn'} — người đọc nên đối chiếu thêm nguồn.`}
            </p>
          )}

          <section className="border-base-300 border-t pt-5">
            <h2 className="text-sm font-semibold">Nguồn tham khảo</h2>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={event.wiki}
                  target="_blank"
                  rel="noreferrer"
                  className="link link-primary break-all"
                >
                  {new URL(event.wiki).hostname.replace(/^www\./, '')}
                </a>
              </li>
              {event.sources.map((source) => (
                <li key={source}>
                  <a
                    href={source}
                    target="_blank"
                    rel="noreferrer"
                    className="link link-hover text-base-content/65 break-all"
                  >
                    {new URL(source).hostname.replace(/^www\./, '')}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <nav
        className="mt-8 grid gap-3 sm:grid-cols-2"
        aria-label="Sự kiện liền kề"
      >
        {previous ? (
          <Link
            href={`/events/${previous.slug}`}
            className="btn btn-soft h-auto justify-start py-3 text-left"
          >
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/events/${next.slug}`}
            className="btn btn-soft h-auto justify-end py-3 text-right"
          >
            {next.title} →
          </Link>
        )}
      </nav>
    </main>
  );
};

export default EventPage;
