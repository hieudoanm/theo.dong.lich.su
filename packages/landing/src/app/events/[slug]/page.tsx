import type { Metadata, NextPage } from 'next';
import { notFound } from 'next/navigation';
import { EVENTS, getAdjacentEvents, getEra, getEvent } from '@/lib/content';
import { EventDetailContent } from './EventDetailContent';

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

const EventPage: NextPage<{
  params: Promise<{ slug: string }>;
}> = async ({ params }) => {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const era = getEra(event.era);
  const { previous, next } = getAdjacentEvents(event.slug);

  return (
    <EventDetailContent
      event={event}
      era={era}
      previous={previous}
      next={next}
    />
  );
};

export default EventPage;
