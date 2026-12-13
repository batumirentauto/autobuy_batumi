const HOST = 'sellpoint.today'
const SITE_URL = `https://${HOST}`
const INDEXNOW_KEY = 'eaa70d2ac906ce1e362d41e8cabaddb1'
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`
const SITEMAP_URL = `${SITE_URL}/sitemap.xml`

const ENDPOINTS = [
  { name: 'Yandex IndexNow', url: 'https://yandex.com/indexnow' },
  { name: 'Bing IndexNow (Bing, DuckDuckGo, Yahoo, ChatGPT Search)', url: 'https://www.bing.com/indexnow' },
]

async function main() {
  // 1. Verify key file is live
  const keyRes = await fetch(KEY_LOCATION)
  if (!keyRes.ok) {
    console.error(`Key file not reachable yet (${keyRes.status}): ${KEY_LOCATION}`)
    process.exit(1)
  }
  const keyText = (await keyRes.text()).trim()
  if (keyText !== INDEXNOW_KEY) {
    console.error(`Key file content mismatch: expected ${INDEXNOW_KEY}, got ${keyText}`)
    process.exit(1)
  }
  console.log(`Key file verified: ${KEY_LOCATION}`)

  // 2. Fetch sitemap and extract all <loc> URLs
  const sitemapRes = await fetch(SITEMAP_URL)
  if (!sitemapRes.ok) {
    console.error(`Failed to fetch sitemap (${sitemapRes.status}): ${SITEMAP_URL}`)
    process.exit(1)
  }
  const xml = await sitemapRes.text()
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim())

  if (urls.length === 0) {
    console.error('No URLs found in sitemap.xml')
    process.exit(1)
  }
  console.log(`Loaded ${urls.length} URLs from ${SITEMAP_URL}`)

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  }

  // 3. Submit to Yandex and Bing IndexNow
  for (const endpoint of ENDPOINTS) {
    const res = await fetch(endpoint.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    })
    const body = await res.text()
    console.log(`${endpoint.name}: HTTP ${res.status}${body ? ` (${body})` : ''}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
