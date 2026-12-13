'use client'

import React from 'react'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { HeroQuiz } from '@/components/HeroQuiz'
import { FAQAccordion } from '@/components/FAQAccordion'
import { Footer } from '@/components/Footer'
import { FloatingBar } from '@/components/FloatingBar'
import { useLanguage } from '@/context/LanguageContext'
import { getLocalizedPath } from '@/lib/seo'
import {
  LANDING_SLUGS,
  LandingSlug,
  landingPagesData,
} from '@/translations/landingPages'
import {
  CheckCircle2,
  ChevronRight,
  Truck,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'

export const LandingPageContent: React.FC<{ slug: LandingSlug }> = ({ slug }) => {
  const { lang, t } = useLanguage()
  const config = landingPagesData[slug]
  const page = config.translations[lang]
  const wa = process.env.NEXT_PUBLIC_WHATSAPP || '995558140677'

  const homeLabel = lang === 'ka' ? 'მთავარი' : lang === 'en' ? 'Home' : 'Главная'
  const otherServicesTitle =
    lang === 'ka'
      ? 'სხვა მიმართულებები'
      : lang === 'en'
        ? 'Other Buyout Services'
        : 'Другие направления выкупа'

  const otherSlugs = LANDING_SLUGS.filter((s) => s !== slug)

  return (
    <>
      <Header />

      <main className="flex-1">
        {/* BREADCRUMBS */}
        <div className="border-b border-slate-900 bg-slate-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400">
              <Link
                href={getLocalizedPath(lang)}
                className="hover:text-amber-400 transition-colors"
              >
                {homeLabel}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-slate-200 font-medium">{page.navLabel}</span>
            </nav>
          </div>
        </div>

        {/* HERO SECTION */}
        <section className="relative pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden border-b border-slate-900">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  {page.hero.badge}
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15]">
                  {page.hero.h1}{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">
                    {page.hero.h1Accent}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                  {page.hero.subtitle}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  {page.hero.bullets.map((bullet, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800"
                    >
                      <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                          {bullet.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">{bullet.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (Pre-selected Quiz) */}
              <div className="lg:col-span-5">
                <HeroQuiz defaultCondition={config.defaultCondition} />
              </div>
            </div>
          </div>
        </section>

        {/* SCENARIOS SECTION */}
        <section className="py-16 sm:py-20 bg-slate-900/40 border-b border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                {page.scenarios.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 mb-4">
                {page.scenarios.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {page.scenarios.desc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {page.scenarios.items.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border-slate-800 hover:border-amber-500/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                      {item.tag}
                    </span>
                    <h3 className="text-base font-bold text-white mt-2 mb-2">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHECKPOINT SERVICE GUARANTEE */}
        <section className="py-16 sm:py-20 border-b border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  {t.service.badge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {t.service.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">{t.service.desc}</p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{t.service.feat1Title}</h4>
                      <p className="text-xs text-slate-400">{t.service.feat1Desc}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{t.service.feat2Title}</h4>
                      <p className="text-xs text-slate-400">{t.service.feat2Desc}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{t.service.feat3Title}</h4>
                      <p className="text-xs text-slate-400">{t.service.feat3Desc}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Truck className="w-5 h-5 text-amber-400 shrink-0" />
                      <div>
                        <span className="font-bold text-white">{t.service.brokenBannerTitle}</span>
                        <p className="text-slate-400">{t.service.brokenBannerDesc}</p>
                      </div>
                    </div>
                    <a
                      href={`https://wa.me/${wa}?text=${encodeURIComponent(t.service.brokenBannerMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shrink-0 transition-colors"
                    >
                      {t.service.brokenBannerBtn}
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="glass-panel p-6 sm:p-8 rounded-2xl border-slate-800 relative">
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800">
                    <div>
                      <span className="text-xs font-semibold text-amber-400">
                        {t.service.locationLabel}
                      </span>
                      <h3 className="text-lg font-bold text-white">{t.service.stoTitle}</h3>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
                      {t.service.boxLabel}
                    </span>
                  </div>

                  <div className="space-y-3 text-xs text-slate-300">
                    <p className="leading-relaxed">
                      📍 <strong className="text-white">{t.service.addrLabel}</strong>{' '}
                      {t.service.addrValue}
                    </p>
                    <p className="leading-relaxed">
                      ⏱ <strong className="text-white">{t.service.hoursLabel}</strong>{' '}
                      {t.service.hoursValue}
                    </p>
                    <p className="leading-relaxed">
                      ☕ <strong className="text-white">{t.service.clientsLabel}</strong>{' '}
                      {t.service.clientsValue}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 flex gap-3">
                    <a
                      href="https://maps.app.goo.gl/paKrzJftPzEZDA1G7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-center text-xs font-semibold text-white transition-colors"
                    >
                      {t.service.btnGoogle}
                    </a>
                    <a
                      href="https://yandex.ru/maps/?text=Batumi+Varshanidze+154"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-center text-xs font-semibold text-white transition-colors"
                    >
                      {t.service.btnYandex}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 STEPS TIMELINE */}
        <section className="py-16 sm:py-20 bg-slate-900/40 border-b border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                {t.steps.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 mb-4">
                {t.steps.title}
              </h2>
              <p className="text-sm text-slate-300">{t.steps.desc}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { num: '01', time: '~10 min', title: t.steps.step1Title, desc: t.steps.step1Desc },
                { num: '02', time: '~20 min', title: t.steps.step2Title, desc: t.steps.step2Desc },
                { num: '03', time: '~40 min', title: t.steps.step3Title, desc: t.steps.step3Desc },
                { num: '04', time: '~10 min', title: t.steps.step4Title, desc: t.steps.step4Desc, green: true },
              ].map((step) => (
                <div key={step.num} className="glass-card rounded-2xl p-6 relative border-slate-800">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-3xl font-black ${
                        step.green ? 'text-emerald-500/40' : 'text-amber-500/40'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        step.green
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}
                    >
                      {step.time}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TAILORED FAQ */}
        <section className="py-16 sm:py-20 border-b border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                FAQ
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 mb-4">
                {page.faq.title}
              </h2>
            </div>

            <FAQAccordion items={page.faq.items} />

            <div className="mt-12 text-center">
              <p className="text-xs sm:text-sm text-slate-400 mb-3">{t.faq.customQuestionNote}</p>
              <a
                href={`https://wa.me/${wa}?text=${encodeURIComponent(t.quiz.waPreFill)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs font-semibold transition-all"
              >
                {t.faq.askMasterBtn}
              </a>
            </div>
          </div>
        </section>

        {/* INTERNAL LINKS TO OTHER SERVICES */}
        <section className="py-14 bg-slate-900/40 border-b border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg sm:text-xl font-bold text-white mb-6">{otherServicesTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherSlugs.map((otherSlug) => {
                const other = landingPagesData[otherSlug].translations[lang]
                return (
                  <Link
                    key={otherSlug}
                    href={getLocalizedPath(lang, otherSlug)}
                    className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/40 transition-all flex items-center justify-between gap-2 group"
                  >
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-amber-400 transition-colors">
                      {other.navLabel}
                    </span>
                    <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingBar />
    </>
  )
}
