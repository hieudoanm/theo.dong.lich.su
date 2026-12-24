import type { Metadata, NextPage } from 'next';
import { notFound } from 'next/navigation';
import { ERAS, getEra, getEventsForEra } from '@/lib/content';
import { EraDetailContent } from './EraDetailContent';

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

  return <EraDetailContent era={era} events={getEventsForEra(era.slug)} />;
};

export default EraPage;
