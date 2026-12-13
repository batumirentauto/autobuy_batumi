import React from 'react'
import type { Metadata } from 'next'
import { LanguageProvider } from '@/context/LanguageContext'
import { MainContent } from '@/components/MainContent'
import { getHomeMetadata, getHomeStructuredData } from '@/lib/seo'

export const metadata: Metadata = getHomeMetadata('en')

export default function EnglishHomePage() {
  const structuredData = getHomeStructuredData('en')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LanguageProvider initialLang="en">
        <MainContent />
      </LanguageProvider>
    </>
  )
}
