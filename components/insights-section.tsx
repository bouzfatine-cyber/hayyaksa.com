"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useTranslations, useLocale } from "next-intl"
import { ArrowRight, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { insightsData } from "@/app/[locale]/insights/data"

/**
 * Maps the `category` id stored on each article in data.ts to its
 * translation key. Kept in sync with the Knowledge Hub filters.
 */
const CATEGORY_LABEL_KEYS: Record<string, string> = {
  businessSetup: "categoryBusinessSetup",
  corporateServices: "categoryCorporateServices",
  hrPayroll: "categoryHRPayroll",
  feasibilitystudies: "categoryfeasibilitystudies",
  immigration: "categoryImmigration",
  strategicPartnerships: "categoryStrategicPartnerships",
  governmentRelations: "categoryGovernmentRelations",
}

export default function InsightsSection() {
  const t = useTranslations("insights")
  const locale = useLocale()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const isRTL = locale === "ar"
  const DirectionArrow = isRTL ? ArrowLeft : ArrowRight

  // Single source of truth: the Knowledge Hub dataset.
  const featuredArticle =
    insightsData.find((article) => article.featured) ??
    insightsData[0]

  const otherArticles = insightsData
    .filter((article) => article !== featuredArticle)
    .slice(0, 3)

  const categoryLabel = (category?: string) => {
    const key = category ? CATEGORY_LABEL_KEYS[category] : undefined
    return key ? t(key) : t("sectionLabel")
  }

  const meta = (article: (typeof insightsData)[number]) =>
    `${t(article.dateKey)} \u2022 ${t(article.readTimeKey)}`

  const CategoryBadge = ({ category }: { category?: string }) => (
    <span className="inline-flex items-center rounded-full bg-[#00338D] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
      {categoryLabel(category)}
    </span>
  )

  const ReadArticle = ({ className = "" }: { className?: string }) => (
    <span
      className={`inline-flex items-center gap-2 text-sm font-semibold text-[#00338D] transition-all group-hover:gap-3 ${className}`}
    >
      {t("readArticle")}
      <DirectionArrow className="w-4 h-4" />
    </span>
  )

  return (
    <section id="insights" className="py-24 bg-[#F8F9FB]" ref={ref} suppressHydrationWarning>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* ================================================================
            SECTION HEADER
        ================================================================ */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-20"
        >
          <div className="max-w-3xl">
            <span className="text-sm font-semibold text-[#4B9FE1] uppercase tracking-[0.2em]">
              {t("sectionLabel")}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 leading-[1.1] tracking-tight">
              {t("libraryTitle")}
            </h2>
          </div>

          <Link
            href={`/${locale}/insights`}
            className="group inline-flex items-center gap-2 text-[#00338D] font-semibold hover:gap-3 transition-all whitespace-nowrap lg:pb-2"
          >
            {t("ExploreKnowledgeHub")}
            <DirectionArrow className="w-5 h-5" />
          </Link>
        </motion.div>

        {/* ================================================================
            FEATURED ARTICLE
        ================================================================ */}
        {featuredArticle && (
          <motion.article
            initial={{ opacity: 1, y: 0 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 lg:mb-16"
          >
            <Link
              href={`/${locale}/insights/${featuredArticle.slug}`}
              className="group block"
            >
              <div className="grid lg:grid-cols-[1.3fr_1fr] bg-white rounded-3xl overflow-hidden border border-black/5 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                {/* Large landscape image */}
                <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[460px] overflow-hidden">
                  <Image
                    src={featuredArticle.image}
                    alt={t(featuredArticle.titleKey)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    unoptimized
                  />
                </div>

                {/* Editorial content */}
                <div className="flex flex-col justify-center gap-6 p-8 md:p-12 lg:p-14">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center rounded-full bg-[#DCEBFA] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#00338D]">
                      {t("featuredLabel")}
                    </span>
                    <CategoryBadge category={featuredArticle.category} />
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight transition-colors group-hover:text-[#00338D]">
                    {t(featuredArticle.titleKey)}
                  </h3>

                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed line-clamp-4">
                    {t(featuredArticle.excerptKey)}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-black/5">
                    <span className="text-sm text-muted-foreground">
                      {meta(featuredArticle)}
                    </span>
                    <ReadArticle />
                  </div>
                </div>
              </div>
            </Link>
          </motion.article>
        )}

        {/* ================================================================
            OTHER ARTICLES — 3 / 2 / 1 columns, equal heights
        ================================================================ */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {otherArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 1, y: 0 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + 0.1 * (index + 1) }}
              className="h-full"
            >
              <Link
                href={`/${locale}/insights/${article.slug}`}
                className="group block h-full"
              >
                <div className="flex h-full flex-col bg-white rounded-2xl overflow-hidden border border-black/5 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                  {/* Consistent image size across every card */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={article.image}
                      alt={t(article.titleKey)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      unoptimized
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
                    <div>
                      <CategoryBadge category={article.category} />
                    </div>

                    <h3 className="font-serif text-xl font-bold text-foreground leading-snug transition-colors group-hover:text-[#00338D]">
                      {t(article.titleKey)}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {t(article.excerptKey)}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-black/5">
                      <span className="text-xs text-muted-foreground">
                        {meta(article)}
                      </span>
                      <ReadArticle className="text-xs" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
