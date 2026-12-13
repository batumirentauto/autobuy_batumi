import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LanguageProvider } from '@/context/LanguageContext'
import { LandingPageContent } from '@/components/LandingPageContent'
import { LANDING_SLUGS, isLandingSlug } from '@/translations/landingPages'
import { getLandingMetadata, getLandingStructuredData } from '@/lib/seo'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return LANDING_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  if (!isLandingSlug(slug)) return {}
  return getLandingMetadata('ru', slug)
}

export default async function RussianLandingPage({ params }: PageProps) {
  const { slug } = await params
  if (!isLandingSlug(slug)) {
    notFound()
  }

  const structuredData = getLandingStructuredData('ru', slug)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LanguageProvider initialLang="ru" currentSlug={slug}>
        <LandingPageContent slug={slug} />
      </LanguageProvider>
    </>
  )
}
