'use client'

import React, { createContext, useContext, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Lang, TranslationDict, translations } from '@/translations'
import { getLocalizedPath } from '@/lib/seo'

interface LanguageContextType {
  lang: Lang
  currentSlug?: string
  setLang: (lang: Lang) => void
  t: TranslationDict
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const LanguageProvider: React.FC<{
  initialLang?: Lang
  currentSlug?: string
  children: React.ReactNode
}> = ({ initialLang = 'ru', currentSlug, children }) => {
  const router = useRouter()
  const lang = initialLang

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (newLang: Lang) => {
    if (newLang === lang) return
    router.push(getLocalizedPath(newLang, currentSlug))
  }

  const t = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, currentSlug, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
