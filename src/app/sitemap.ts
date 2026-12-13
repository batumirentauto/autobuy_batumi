import type { MetadataRoute } from 'next'
import { Lang } from '@/translations'
import { LANDING_SLUGS } from '@/translations/landingPages'
import { getHreflangAlternates, getLocalizedUrl } from '@/lib/seo'

const LANGS: Lang[] = ['ru', 'ka', 'en']

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const entries: MetadataRoute.Sitemap = []

  // 3 localized homepages (/, /ka, /en)
  for (const lang of LANGS) {
    entries.push({
      url: getLocalizedUrl(lang),
      lastModified: now,
      changeFrequency: 'daily',
      priority: lang === 'ru' ? 1.0 : 0.95,
      alternates: {
        languages: getHreflangAlternates(),
      },
    })
  }

  // 5 targeted landing pages × 3 languages = 15 URLs
  for (const slug of LANDING_SLUGS) {
    for (const lang of LANGS) {
      entries.push({
        url: getLocalizedUrl(lang, slug),
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.85,
        alternates: {
          languages: getHreflangAlternates(slug),
        },
      })
    }
  }

  return entries
}
