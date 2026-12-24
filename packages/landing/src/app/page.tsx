import Link from 'next/link';
import type { NextPage } from 'next';
import { ERAS, EVENTS } from '@/lib/content';
import { formatYear } from '@/games/theo-dong-lich-su/engine';

const FEATURED_SLUGS = [
  'vn-ngo-quyen-938',
  'vn-bach-dang-1288',
  'vn-dong-da-1789',
  'vn-independence-declaration-1945',
  'vn-dien-bien-phu-1954',
];

const eventBySlug = (slug: string, fallbackIndex: number) =>
  EVENTS.find((event) => event.slug === slug) ?? EVENTS[fallbackIndex];

const HomePage: NextPage = () => {
  const years = EVENTS.map((event) => event.year).filter(
    (year): year is number => year !== null
  );
  const historyYears =
    Math.floor((Math.max(...years) - Math.min(...years)) / 1000) * 1000;
  const formattedHistoryYears = `${new Intl.NumberFormat('vi-VN').format(historyYears)}+`;
  const featured = FEATURED_SLUGS.map((slug) =>
    EVENTS.find((event) => event.slug === slug)
  ).filter((event) => event !== undefined);

  const previewCard = eventBySlug('vn-thang-long-1010', 0);
  const previewBefore = eventBySlug('vn-ngo-quyen-938', 1);
  const previewAfter = eventBySlug('vn-bach-dang-1288', 2);

  const stats = [
    { value: EVENTS.length, label: 'sự kiện' },
    { value: ERAS.length, label: 'thời đại' },
    { value: formattedHistoryYears, label: 'năm lịch sử' },
  ];

  return (
    <main>
      <section className="border-base-300 border-b">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:py-24">
          <div>
            <p className="text-primary text-sm font-semibold">
              Trò chơi xếp dòng thời gian lịch sử Việt Nam
            </p>
            <h1 className="font-display mt-4 max-w-xl text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl">
              <span className="block">Dòng thời gian.</span>
              <span className="text-primary block">Sai một lần là hết.</span>
            </h1>
            <p className="text-base-content/70 mt-6 max-w-lg text-base leading-7">
              Đặt từng sự kiện vào đúng khoảng trống giữa các mốc đã có. Mỗi câu
              đúng được một điểm; chỉ một lựa chọn sai cũng kết thúc ván chơi.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/play" className="btn btn-primary btn-lg">
                Chơi ngay
              </Link>
              <Link href="/eras" className="btn btn-outline btn-lg">
                Xem các thời đại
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
          </div>

          <div className="lg:pl-4">
            <div className="card border-base-300 bg-base-100 overflow-hidden border">
              <div className="border-base-300 flex items-center justify-between border-b px-4 py-3">
                <span className="text-sm font-semibold">Lượt 1</span>
                <span className="font-mono text-sm font-semibold tabular-nums">
                  Điểm 0
                </span>
              </div>
              <div className="bg-base-200/50 grid gap-4 p-4 sm:grid-cols-[260px_1fr] sm:gap-0 sm:p-6">
                <article className="border-base-300 flex flex-col gap-3 sm:border-r sm:pr-6">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-lg font-bold">
                      {previewCard.title}
                    </h2>
                    <span className="font-mono text-lg font-bold tabular-nums">
                      ????
                    </span>
                  </div>
                  <p className="text-base-content/65 line-clamp-4 text-sm leading-6">
                    {previewCard.summary}
                  </p>
                </article>

                <div className="flex flex-col justify-center sm:pl-6">
                  <div className="border-primary/50 bg-base-100 flex items-center gap-3 rounded-r-lg border-l-4 px-3 py-3">
                    <span className="text-primary w-20 shrink-0 font-mono text-xs font-semibold tabular-nums">
                      {formatYear(previewBefore.year)}
                    </span>
                    <span className="text-sm font-semibold">
                      {previewBefore.title}
                    </span>
                  </div>
                  <div className="border-primary text-primary my-2 flex items-center justify-center rounded-full border-2 border-dashed px-3 py-4 text-sm font-semibold">
                    Đặt ở đây
                  </div>
                  <div className="border-primary/50 bg-base-100 flex items-center gap-3 rounded-r-lg border-l-4 px-3 py-3">
                    <span className="text-primary w-20 shrink-0 font-mono text-xs font-semibold tabular-nums">
                      {formatYear(previewAfter.year)}
                    </span>
                    <span className="text-sm font-semibold">
                      {previewAfter.title}
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-base-300 text-base-content/65 border-t px-4 py-3 text-xs leading-5">
                Vị trí hợp lệ luôn nằm giữa các mốc trên dòng thời gian — không
                đặt trước mốc đầu hoặc sau mốc cuối.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-3xl font-bold">Cách chơi</h2>
          <p className="text-base-content/65 mt-2 text-sm leading-6">
            Luật chơi ngắn gọn, nhưng đủ khó để thử thách trí nhớ lịch sử của
            bạn.
          </p>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {[
            [
              'Đọc sự kiện',
              'Nhận một sự kiện với năm và các manh mối thời gian bị che.',
            ],
            [
              'Chọn vị trí',
              'Chọn một khoảng trống giữa các mốc đã xuất hiện trên dòng thời gian.',
            ],
            [
              'Giữ chuỗi đúng',
              'Mỗi vị trí đúng được một điểm. Sai một lần là ván chơi kết thúc.',
            ],
          ].map(([title, body], index) => (
            <li key={title} className="border-base-300 border-t pt-4">
              <span className="text-primary font-mono text-sm font-semibold tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display mt-2 text-xl font-bold">{title}</h3>
              <p className="text-base-content/65 mt-2 text-sm leading-6">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-base-300 bg-base-200/40 border-t">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-3xl font-bold">
              Từ tiền sử đến hiện đại
            </h2>
            <p className="text-base-content/65 mt-3 text-sm leading-6">
              Dữ liệu được lưu trong YAML, kiểm tra bằng Python và xuất thành
              các trang tĩnh cho từng sự kiện. Bạn có thể học theo từng thời đại
              hoặc đọc từng cột mốc độc lập.
            </p>
            <Link href="/eras" className="btn btn-soft mt-5">
              Khám phá {ERAS.length} thời đại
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
                  {formatYear(event.year)}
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
