'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { insightsData } from './data';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

/**
 * Category filters (client-side only — no backend filtering).
 * Each id maps to a translation key. Article `category` values in data.ts
 * reference these same ids, so badges and filtering stay in sync.
 */
const categories = [
  { id: 'all', labelKey: 'filterAll' },
  { id: 'businessSetup', labelKey: 'categoryBusinessSetup' },
  { id: 'corporateServices', labelKey: 'categoryCorporateServices' },
  { id: 'hrPayroll', labelKey: 'categoryHRPayroll' },
  { id: 'feasibilitystudies', labelKey: 'categoryfeasibilitystudies' },
  { id: 'immigration', labelKey: 'categoryImmigration' },
  { id: 'strategicPartnerships', labelKey: 'categoryStrategicPartnerships' },
  { id: 'governmentRelations', labelKey: 'categoryGovernmentRelations' },
];

const categoryLabelKey = (id: string) =>
  categories.find((c) => c.id === id)?.labelKey ?? 'sectionLabel';

export function InsightsClient() {
  const t = useTranslations('insights');
  const locale = useLocale();

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const trimmed = query.trim().toLowerCase();
  const isFiltering = activeCategory !== 'all' || trimmed !== '';

  const matches = (insight: (typeof insightsData)[number]) => {
    const inCategory = activeCategory === 'all' || insight.category === activeCategory;
    if (!inCategory) return false;
    if (!trimmed) return true;
    const haystack = `${t(insight.titleKey)} ${t(insight.excerptKey)}`.toLowerCase();
    return haystack.includes(trimmed);
  };

  // Default view: one featured article + the rest in the grid.
  // While searching/filtering: no featured hero, all matches flow into the grid.
  const filtered = insightsData.filter(matches);
  const featured = isFiltering ? null : insightsData[0];
  const gridItems = isFiltering ? filtered : insightsData.slice(1);

  const resetFilters = () => {
    setQuery('');
    setActiveCategory('all');
  };

  // Reusable, RTL-aware "Read Article" affordance (preserves existing arrow logic).
  const ReadArticle = () => (
    <span
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00338D]"
      dir="ltr"
    >
      {locale === 'ar' ? (
        <>
          <span aria-hidden>←</span>
          <span>{t('readArticle')}</span>
        </>
      ) : (
        <>
          <span>{t('readArticle')}</span>
          <span aria-hidden>→</span>
        </>
      )}
    </span>
  );

  // Solid brand-blue category badge.
  const CategoryBadge = ({ categoryId }: { categoryId: string }) => (
    <span className="inline-flex items-center rounded-full bg-[#00338D] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
      {t(categoryLabelKey(categoryId))}
    </span>
  );

  // Date • reading time (uses existing translation values, e.g. "June 19, 2026 • 8 minutes").
  const meta = (insight: (typeof insightsData)[number]) =>
    `${t(insight.dateKey)} \u2022 ${t(insight.readTimeKey)}`;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background pt-20">
        {/* ===================================================================
            1. EDITORIAL HERO — serif title, subtitle, rounded search
        =================================================================== */}
        <section className="px-6 pb-16 pt-16 md:px-8 md:pb-20 md:pt-28">
          <div className="container mx-auto max-w-4xl text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {t('sectionLabel')}
            </p>

            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-6xl">
              {t('libraryTitle')}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {t('librarySubtitle')}
            </p>

            {/* Search */}
            <div className="mx-auto mt-10 max-w-xl md:mt-12">
              <div className="relative">
                <svg
                  className="pointer-events-none absolute start-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  aria-label={t('searchPlaceholder')}
                  className="w-full rounded-full border border-border bg-white py-4 pe-6 ps-14 text-base text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-[#4B9FE1] focus:ring-2 focus:ring-[#4B9FE1]/30"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            2. CATEGORY PILLS — blue active / light gray inactive
        =================================================================== */}
        <section className="px-6 pb-12 md:px-8 md:pb-16">
          <div className="container mx-auto">
            <div className="flex flex-wrap justify-center gap-2.5 md:gap-3">
              {categories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'rounded-full bg-[#00338D] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B9FE1]/50'
                        : 'rounded-full bg-muted px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-[#DCEBFA] hover:text-[#00338D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B9FE1]/50'
                    }
                  >
                    {t(cat.labelKey)}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            3 + 4. FEATURED ARTICLE + LATEST GRID
        =================================================================== */}
        <section className="px-6 pb-24 md:px-8 md:pb-28">
          <div className="container mx-auto">
            {/* Featured (default view only) — image LEFT (wider), details RIGHT */}
            {featured && (
              <article className="group mb-14 overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:shadow-xl md:mb-20">
                <Link
                  href={`/${locale}/insights/${featured.slug}`}
                  className="grid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B9FE1]/50 lg:grid-cols-[1.3fr_1fr]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[440px]">
                    <Image
                      src={featured.image}
                      alt={t(featured.titleKey)}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
                    />
                  </div>

                  <div className="flex flex-col justify-center gap-5 p-8 md:p-12 lg:p-14">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center rounded-full bg-[#DCEBFA] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#00338D]">
                        {t('featuredLabel')}
                      </span>
                      <CategoryBadge categoryId={featured.category} />
                    </div>

                    <h2 className="font-serif text-2xl font-bold leading-tight text-foreground md:text-3xl lg:text-4xl">
                      {t(featured.titleKey)}
                    </h2>

                    <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                      {t(featured.excerptKey)}
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-4 border-t border-border pt-5">
                      <span className="text-sm text-muted-foreground">{meta(featured)}</span>
                      <ReadArticle />
                    </div>
                  </div>
                </Link>
              </article>
            )}

            {/* Latest grid — 3 / 2 / 1 columns, identical image heights */}
            {gridItems.length > 0 ? (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {gridItems.map((insight) => (
                  <article
                    key={insight.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <Link
                      href={`/${locale}/insights/${insight.slug}`}
                      className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B9FE1]/50"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={insight.image}
                          alt={t(insight.titleKey)}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
                        />
                      </div>

                      <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
                        <div className="flex items-center justify-between gap-3">
                          <CategoryBadge categoryId={insight.category} />
                        </div>

                        <h3 className="font-serif text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-[#00338D]">
                          {t(insight.titleKey)}
                        </h3>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {t(insight.excerptKey)}
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
                          <span className="text-xs text-muted-foreground">{meta(insight)}</span>
                          <ReadArticle />
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              /* Empty state — invites the reader to reset */
              <div className="mx-auto max-w-md py-16 text-center md:py-24">
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {t('noResultsTitle')}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {t('noResultsSubtitle')}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex items-center rounded-full bg-[#00338D] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#002a73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B9FE1]/50"
                >
                  {t('filterAll')}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ===================================================================
            5. BOTTOM CTA — premium brand-blue panel
        =================================================================== */}
        <section className="px-6 pb-24 md:px-8 md:pb-32">
          <div className="container mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-[#00338D] px-8 py-16 text-center md:px-16 md:py-24">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(120% 120% at 100% 0%, rgba(75,159,225,0.35) 0%, rgba(0,51,141,0) 55%)',
                }}
              />
              <div className="relative">
                <h2 className="font-serif text-3xl font-bold text-white md:text-4xl">
                  {t('ctaTitle')}
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
                  {t('ctaSubtitle')}
                </p>
                <Link
                  href={`/${locale}/#contact`}
                  className="mt-8 inline-flex items-center rounded-full bg-white px-8 py-4 text-base font-semibold text-[#00338D] shadow-lg transition-colors hover:bg-[#DCEBFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {t('ctaButton')}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
