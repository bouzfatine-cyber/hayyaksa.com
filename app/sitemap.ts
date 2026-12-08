import type { MetadataRoute } from 'next'
import { locales } from '../i18n'
import { insightsData } from './[locale]/insights/data'

const SITE_URL = 'https://hayyaksa.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    const languages = Object.fromEntries(
      locales.map((language) => [
        language,
        `${SITE_URL}/${language}`,
      ]),
    )
    languages['x-default'] = `${SITE_URL}/en`

    entries.push({
      url: `${SITE_URL}/${locale}`,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: { languages },
    })

    entries.push({
      url: `${SITE_URL}/${locale}/insights`,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((language) => [
            language,
            `${SITE_URL}/${language}/insights`,
          ]),
        ),
      },
    })

    for (const insight of insightsData) {
      entries.push({
        url: `${SITE_URL}/${locale}/insights/${insight.slug}`,
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: {
          languages: Object.fromEntries(
            locales.map((language) => [
              language,
              `${SITE_URL}/${language}/insights/${insight.slug}`,
            ]),
          ),
        },
      })
    }
  }

  return entries
}
