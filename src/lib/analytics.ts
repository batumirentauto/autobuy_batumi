export const YM_COUNTER_ID = Number(process.env.NEXT_PUBLIC_YM_ID || 115100259)
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID || 'G-HJKM441092'

type YmMethod = 'init' | 'hit' | 'reachGoal' | 'params' | 'userParams'

declare global {
  interface Window {
    ym?: (id: number, method: YmMethod, ...args: unknown[]) => void
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return

  if (
    typeof window.ym === 'function' &&
    YM_COUNTER_ID &&
    !Number.isNaN(YM_COUNTER_ID)
  ) {
    if (params) {
      window.ym(YM_COUNTER_ID, 'reachGoal', eventName, params)
    } else {
      window.ym(YM_COUNTER_ID, 'reachGoal', eventName)
    }
  }

  if (typeof window.gtag === 'function' && GA_MEASUREMENT_ID) {
    if (params) {
      window.gtag('event', eventName, params)
    } else {
      window.gtag('event', eventName)
    }
  }
}

export function trackPageView(url: string): void {
  if (typeof window === 'undefined') return

  if (
    typeof window.ym === 'function' &&
    YM_COUNTER_ID &&
    !Number.isNaN(YM_COUNTER_ID)
  ) {
    window.ym(YM_COUNTER_ID, 'hit', url, {
      title: document.title,
      referer: document.referrer,
    })
  }

  if (typeof window.gtag === 'function' && GA_MEASUREMENT_ID) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
      page_title: document.title,
    })
  }
}
