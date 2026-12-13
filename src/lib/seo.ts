import type { Metadata } from 'next'
import { Lang, translations } from '@/translations'
import { LandingSlug, landingPagesData } from '@/translations/landingPages'

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SERVER_URL || 'https://sellpoint.today'
).replace(/\/$/, '')

export function getLocalizedPath(lang: Lang, slug?: string): string {
  const prefix = lang === 'ru' ? '' : `/${lang}`
  if (!slug) {
    return prefix || '/'
  }
  return `${prefix}/${slug}`
}

export function getLocalizedUrl(lang: Lang, slug?: string): string {
  const path = getLocalizedPath(lang, slug)
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`
}

export function getHreflangAlternates(slug?: string): Record<string, string> {
  return {
    ru: getLocalizedUrl('ru', slug),
    ka: getLocalizedUrl('ka', slug),
    en: getLocalizedUrl('en', slug),
    'x-default': getLocalizedUrl('ru', slug),
  }
}

const OG_LOCALES: Record<Lang, string> = {
  ru: 'ru_RU',
  ka: 'ka_GE',
  en: 'en_US',
}

const HOME_SEO: Record<
  Lang,
  {
    title: string
    description: string
    ogTitle: string
    ogDescription: string
    keywords: string[]
  }
> = {
  ru: {
    title: 'Срочный выкуп авто в Батуми за 2 часа | Выкуп автомобилей SellPoint Batumi',
    description:
      'Честный срочный выкуп автомобилей в Батуми за 2 часа с дисконтом 15–25% от рынка. Осмотр на подъемнике собственного СТО CheckPoint за 20 минут. Расчет на месте наличными (USD, GEL) или USDT. Закрытие залогов TBC / Bank of Georgia.',
    ogTitle: 'Срочный выкуп авто в Батуми за 2 часа — SellPoint Batumi',
    ogDescription:
      'Осмотр на подъемнике собственного СТО CheckPoint за 20 мин. Мгновенная выплата всей суммы (USD, GEL, USDT). Оформление в Service Agency за наш счет.',
    keywords: [
      'срочный выкуп авто батуми',
      'продать авто батуми',
      'выкуп автомобилей батуми',
      'автовыкуп батуми',
      'продать машину батуми срочно',
      'выкуп битых авто батуми',
      'выкуп кредитных авто грузия',
      'SellPoint batumi',
      'СТО CheckPoint батуми',
    ],
  },
  ka: {
    title: 'ავტომობილების სასწრაფო გამოსყიდვა ბათუმში 2 საათში | SellPoint Batumi',
    description:
      'ავტომობილების სასწრაფო გამოსყიდვა ბათუმში 2 საათში. შემოწმება საკუთარ CheckPoint სერვისში ამწეზე 20 წუთში. თანხა ადგილზევე (USD, GEL, USDT). TBC / Bank of Georgia-ს სესხის დაფარვა.',
    ogTitle: 'ავტომობილების სასწრაფო გამოსყიდვა ბათუმში — SellPoint Batumi',
    ogDescription:
      'დიაგნოსტიკა CheckPoint სერვისში 20 წუთში. თანხა ადგილზე (USD, GEL, USDT), გადაფორმება ჩვენს ხარჯზე.',
    keywords: [
      'ავტომობილების გამოსყიდვა ბათუმში',
      'მანქანის სასწრაფო გამოსყიდვა ბათუმი',
      'მანქანის ჩაბარება ბათუმში',
      'ავარიული მანქანების გამოსყიდვა',
      'დაგირავებული მანქანის გაყიდვა',
      'SellPoint batumi',
    ],
  },
  en: {
    title: 'Instant Car Buyout in Batumi in 2 Hours | Sell Your Car Fast — SellPoint Batumi',
    description:
      'Honest instant car buying in Batumi in 2 hours. 20-minute lift inspection at our CheckPoint auto service. Immediate cash payout (USD, GEL) or USDT. TBC / Bank of Georgia loans settled.',
    ogTitle: 'Instant Car Buyout in Batumi in 2 Hours — SellPoint Batumi',
    ogDescription:
      '20-min inspection at CheckPoint workshop. Instant payout in USD, GEL, or USDT. MIA Service Agency transfer covered by us.',
    keywords: [
      'sell car fast batumi',
      'instant car buyer batumi',
      'sell car batumi georgia',
      'cash for cars batumi',
      'sell car for usdt georgia',
      'sell damaged car batumi',
      'SellPoint batumi',
    ],
  },
}

export function getOgImageUrl(lang: Lang, slug?: LandingSlug): string {
  const name = slug ? `${slug}-${lang}.png` : `home-${lang}.png`
  return `${SITE_URL}/og/${name}`
}

export function getHomeMetadata(lang: Lang): Metadata {
  const seo = HOME_SEO[lang]
  const canonical = getLocalizedUrl(lang)
  const ogImage = getOgImageUrl(lang)
  const alternateLocales = (['ru', 'ka', 'en'] as Lang[])
    .filter((l) => l !== lang)
    .map((l) => OG_LOCALES[l])

  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical,
      languages: getHreflangAlternates(),
    },
    openGraph: {
      title: seo.ogTitle,
      description: seo.ogDescription,
      url: canonical,
      siteName: 'SellPoint Batumi',
      locale: OG_LOCALES[lang],
      alternateLocale: alternateLocales,
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: seo.ogTitle,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.ogTitle,
      description: seo.ogDescription,
      images: [ogImage],
    },
  }
}

export function getLandingMetadata(lang: Lang, slug: LandingSlug): Metadata {
  const page = landingPagesData[slug].translations[lang]
  const canonical = getLocalizedUrl(lang, slug)
  const ogImage = getOgImageUrl(lang, slug)
  const alternateLocales = (['ru', 'ka', 'en'] as Lang[])
    .filter((l) => l !== lang)
    .map((l) => OG_LOCALES[l])

  return {
    metadataBase: new URL(SITE_URL),
    title: page.seo.title,
    description: page.seo.description,
    keywords: page.seo.keywords,
    alternates: {
      canonical,
      languages: getHreflangAlternates(slug),
    },
    openGraph: {
      title: page.seo.title,
      description: page.seo.description,
      url: canonical,
      siteName: 'SellPoint Batumi',
      locale: OG_LOCALES[lang],
      alternateLocale: alternateLocales,
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: page.seo.title,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.seo.title,
      description: page.seo.description,
      images: [ogImage],
    },
  }
}

export function getHomeStructuredData(lang: Lang) {
  const url = getLocalizedUrl(lang)
  const t = translations[lang]
  const seo = HOME_SEO[lang]

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AutoDealer',
        '@id': `${SITE_URL}/#organization`,
        name: 'SellPoint Batumi',
        url,
        logo: `${SITE_URL}/icon.png`,
        image: getOgImageUrl(lang),
        description: seo.description,
        telephone: '+995 558 140 677',
        priceRange: '$$$$',
        areaServed: {
          '@type': 'City',
          name: 'Batumi',
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: '154 Mamiya Varshanidze St, Box 4 (CheckPoint)',
          addressLocality: 'Batumi',
          addressCountry: 'GE',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 41.6239948640617,
          longitude: 41.63840215223446,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '10:00',
            closes: '19:00',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: t.faq.questions.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  }
}

export function getLandingStructuredData(lang: Lang, slug: LandingSlug) {
  const url = getLocalizedUrl(lang, slug)
  const homeUrl = getLocalizedUrl(lang)
  const page = landingPagesData[slug].translations[lang]
  const homeLabel = lang === 'ka' ? 'მთავარი' : lang === 'en' ? 'Home' : 'Главная'

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.navLabel,
        description: page.seo.description,
        provider: {
          '@type': 'AutoDealer',
          '@id': `${SITE_URL}/#organization`,
          name: 'SellPoint Batumi',
          telephone: '+995 558 140 677',
        },
        areaServed: {
          '@type': 'City',
          name: 'Batumi',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: homeLabel,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: page.navLabel,
            item: url,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  }
}
