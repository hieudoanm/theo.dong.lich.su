'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { HomeGamePreview } from '@/components/HomeGamePreview';
import { ERAS, EVENTS } from '@/lib/content';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import { useI18n } from '@/i18n';

const FEATURED_SLUGS = [
  'vn-ngo-quyen-938',
  'vn-bach-dang-1288',
  'vn-dong-da-1789',
  'vn-independence-declaration-1945',
  'vn-dien-bien-phu-1954',
];

const ease = [0.22, 1, 0.36, 1] as const;

const HomePage = () => {
  const { language, locale, t } = useI18n();
  const years = EVENTS.map((event) => event.year).filter(
    (year): year is number => year !== null
  );
  const historyYears =
    years.length > 0
      ? Math.floor((Math.max(...years) - Math.min(...years)) / 1000) * 1000
      : 0;
  const formattedHistoryYears = `${new Intl.NumberFormat(locale).format(historyYears)}+`;
  const featured = FEATURED_SLUGS.map((slug) =>
    EVENTS.find((event) => event.slug === slug)
  ).filter((event) => event !== undefined);

  const stats = [
    { value: EVENTS.length, label: t('home.statsEvents') },
    { value: ERAS.length, label: t('home.statsEras') },
    { value: formattedHistoryYears, label: t('home.statsYears') },
  ];
  const steps = [
    [t('home.stepReadTitle'), t('home.stepReadBody')],
    [t('home.stepPlaceTitle'), t('home.stepPlaceBody')],
    [t('home.stepStreakTitle'), t('home.stepStreakBody')],
  ];

  return (
    <main>
      <section className="border-base-300 border-b">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            <p className="text-primary text-sm font-semibold">
              {t('home.eyebrow')}
            </p>
            <h1 className="font-display mt-4 max-w-xl text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl">
              <span className="block">{t('home.headlineA')}</span>
              <span className="text-primary block">{t('home.headlineB')}</span>
            </h1>
            <p className="text-base-content/70 mt-6 max-w-lg text-base leading-7">
              {t('home.intro')}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/play" className="btn btn-primary btn-lg">
                {t('common.playNow')}
              </Link>
              <Link href="/eras" className="btn btn-outline btn-lg">
                {t('home.browseEras')}
              </Link>
            </div>
            <dl className="border-base-300 mt-10 grid max-w-md grid-cols-3 gap-4 border-t pt-5">
              {stats.map((item) => (
                <div key={item.label} className="flex flex-col">
                  <dt className="text-base-content/65 order-2 text-xs">
                    {item.label}
                  </dt>
                  <dd className="order-1 m-0 font-mono text-2xl font-semibold tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <HomeGamePreview />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-3xl font-bold">
            {t('home.howToTitle')}
          </h2>
          <p className="text-base-content/65 mt-2 text-sm leading-6">
            {t('home.howToDescription')}
          </p>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(([title, body], index) => (
            <motion.li
              key={title}
              className="border-base-300 border-t pt-4"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease }}
            >
              <span className="text-primary font-mono text-sm font-semibold tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display mt-2 text-xl font-bold">{title}</h3>
              <p className="text-base-content/65 mt-2 text-sm leading-6">
                {body}
              </p>
            </motion.li>
          ))}
        </ol>
      </section>

      <section className="border-base-300 bg-base-200/40 border-t">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-3xl font-bold">
              {t('home.dataTitle')}
            </h2>
            <p className="text-base-content/65 mt-3 text-sm leading-6">
              {t('home.dataBody')}
            </p>
            <Link href="/eras" className="btn btn-soft mt-5">
              {t('home.exploreEras', { count: ERAS.length })}
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {featured.map((event) => (
              <Link
                key={event.slug}
                href={`/events/${event.slug}`}
                className="group border-base-300 hover:border-primary flex items-baseline gap-4 border-b pb-3 transition-colors"
              >
                <span className="text-primary w-24 shrink-0 font-mono text-sm font-semibold tabular-nums">
                  {formatYear(event.year, language)}
                </span>
                <span className="group-hover:text-primary text-sm font-semibold transition-colors">
                  {event.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
