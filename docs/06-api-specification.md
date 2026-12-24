# 06 — API Specification

There is no backend API. The "API" is the static URL surface.

## Routes

| Route | Content |
| --- | --- |
| `/` | Landing: hero, how-to-play, featured eras |
| `/play` | Gameplay surface (round setup → ordering → scoring → result) |
| `/eras` | Chronological era index |
| `/eras/[slug]` | Era detail with ordered events |
| `/events/[slug]` | Event detail with context |
| `/sitemap.xml` | Auto-generated sitemap |
| `/robots.txt` | Crawler policy (`robots.ts`) |

## URL rules

- Slugs are lowercase kebab-case, stable once published.
- `basePath: /theo.dong.lich.su` applies in production only; internal
  links use `next/link`.
- 404s render `not-found.tsx`; unknown slugs must `notFound()`.

## Metadata contract

Every indexable route exports `generateMetadata` (or static `metadata`)
with: `title`, `description`, `alternates.canonical`, `openGraph`.
