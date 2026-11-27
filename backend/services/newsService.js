'use strict'

const fs = require('node:fs/promises')
const path = require('node:path')
const { XMLParser, XMLValidator } = require('fast-xml-parser')
const starter = require('../data/starterNews.json')

const CACHE_MINUTES = 60
const MAX_AGE_DAYS = 21
const PER_REGION = 24
const MAX_FEED_BYTES = 2 * 1024 * 1024
const cacheFile = path.resolve(
  process.env.NEWS_CACHE_FILE || path.resolve(__dirname, '../../data/news-cache.json'),
)
const feeds = [
  ['in', 'Analytics India Magazine', 'https://analyticsindiamag.com/feed/', false],
  ['in', 'Inc42', 'https://inc42.com/feed/', true],
  ['in', 'YourStory', 'https://yourstory.com/feed', true],
  ['in', 'MediaNama', 'https://www.medianama.com/feed/', true],
  ['in', 'PIB (Government of India)', 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3', true],
  ['in', 'The Hindu BusinessLine', 'https://www.thehindubusinessline.com/info-tech/feeder/default.rss', true],
  ['world', 'MIT Technology Review', 'https://www.technologyreview.com/topic/artificial-intelligence/feed', false],
  ['world', 'The Robot Report', 'https://www.therobotreport.com/feed/', false],
  ['world', 'IEEE Spectrum', 'https://spectrum.ieee.org/feeds/topic/robotics.rss', false],
  ['world', 'NVIDIA Blog', 'https://blogs.nvidia.com/feed/', true],
  ['world', 'TechCrunch', 'https://techcrunch.com/category/artificial-intelligence/feed/', false],
  ['world', 'VentureBeat', 'https://venturebeat.com/category/ai/feed/', false],
]
const keepIf = /\b(AI|A\.I\.|artificial intelligence|machine learning|deep learning|robot\w*|automation|edge AI|computer vision|physical AI|embodied|humanoid|semiconductor|chip|GPU|IndiaAI|skilling|upskill\w*|AI skills?)\b/i
const blockedTerms = ['obituary', 'horoscope', 'betting', 'casino', 'deepfake porn']
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  textNodeName: '#text',
  parseTagValue: false,
  parseAttributeValue: false,
  htmlEntities: true,
})

let news = { ...starter, starter: true }
let feedReports = []
let cacheLoaded = false
let lastRefreshAttempt = 0
let refreshInProgress

function asArray(value) {
  if (value === undefined || value === null) return []
  return Array.isArray(value) ? value : [value]
}

function textValue(value) {
  if (typeof value === 'string' || typeof value === 'number') return String(value)
  if (value && typeof value === 'object') {
    const text = value['#text'] ?? value.__cdata
    if (typeof text === 'string' || typeof text === 'number') return String(text)
  }
  return ''
}

function clean(value) {
  return textValue(value)
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/\s+/g, ' ')
    .trim()
}

function linkValue(value) {
  const links = asArray(value)
  const alternate = links.find((link) => link && typeof link === 'object' && link['@_rel'] === 'alternate')
  const link = alternate || links.find((item) => item && typeof item === 'object' && item['@_href']) || links[0]
  if (link && typeof link === 'object') return textValue(link['@_href'] || link['#text'])
  return textValue(link)
}

function getEntries(document) {
  const root = document.rss || document['rdf:RDF'] || document.feed || document
  const channel = root.channel || root
  return asArray(channel.item || channel.entry)
}

function isBlocked(text) {
  return blockedTerms.some((term) => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`\\b${escaped}\\b`, 'i').test(text)
  })
}

function validArticleUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

async function fetchFeed([region, source, url, filter]) {
  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AILabsNews/1.0; +https://ai-labs.technology)' },
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const xml = await response.text()
    if (Buffer.byteLength(xml, 'utf8') > MAX_FEED_BYTES) throw new Error('Feed response exceeded 2 MB.')

    const validation = XMLValidator.validate(xml)
    if (validation !== true) throw new Error(validation.err.msg)
    const document = parser.parse(xml)
    const entries = getEntries(document)
    const cutoff = Date.now() - MAX_AGE_DAYS * 24 * 60 * 60 * 1000
    const items = []

    for (const entry of entries) {
      const title = clean(entry.title)
      const link = linkValue(entry.link)
      const dateText = textValue(entry.pubDate || entry.published || entry.updated)
      const dateValue = Date.parse(dateText)
      const date = Number.isFinite(dateValue) ? new Date(dateValue).toISOString() : null
      const description = clean(entry.description || entry.summary || entry['content:encoded'])
      const searchableText = `${title} ${description}`

      if (!title || !validArticleUrl(link)) continue
      if (date && dateValue < cutoff) continue
      if (filter && !keepIf.test(searchableText)) continue
      if (isBlocked(searchableText)) continue

      items.push({ t: title, u: link, s: source, d: date, r: region })
    }

    return { items, report: [source, `ok, ${items.length} stories kept`] }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    return { items: [], report: [source, message.slice(0, 200)] }
  }
}

function selectLatestItems(items) {
  items.sort((left, right) => (Date.parse(right.d || '') || 0) - (Date.parse(left.d || '') || 0))
  const seen = new Set()
  const counts = { in: 0, world: 0 }

  return items.filter((item) => {
    const key = item.t.toLowerCase().replace(/[^a-z0-9]/g, '')
    if (seen.has(key) || counts[item.r] >= PER_REGION) return false
    seen.add(key)
    counts[item.r] += 1
    return true
  })
}

async function loadCache() {
  if (cacheLoaded) return
  cacheLoaded = true

  try {
    const cached = JSON.parse(await fs.readFile(cacheFile, 'utf8'))
    if (!cached || !Array.isArray(cached.items)) throw new Error('Cached news data has an invalid shape.')
    news = cached
    const updatedAt = Date.parse(cached.updated || '')
    if (Number.isFinite(updatedAt)) lastRefreshAttempt = Math.min(updatedAt, Date.now())
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error('News cache could not be loaded; using starter headlines.', {
        message: error instanceof Error ? error.message : String(error),
      })
    }
  }
}

async function writeCache(payload) {
  const temporaryFile = `${cacheFile}.${process.pid}.tmp`
  await fs.mkdir(path.dirname(cacheFile), { recursive: true, mode: 0o750 })
  await fs.writeFile(temporaryFile, JSON.stringify(payload), { encoding: 'utf8', mode: 0o640 })
  await fs.rename(temporaryFile, cacheFile)
}

async function refreshNews() {
  if (refreshInProgress) return refreshInProgress
  lastRefreshAttempt = Date.now()
  refreshInProgress = (async () => {
    const results = await Promise.all(feeds.map(fetchFeed))
    feedReports = results.map((result) => result.report)
    const items = selectLatestItems(results.flatMap((result) => result.items))

    if (items.length === 0) {
      console.warn('News refresh returned no stories; keeping the last available headlines.')
      return news
    }

    const updated = { updated: new Date().toISOString(), items }
    news = updated
    try {
      await writeCache(updated)
    } catch (error) {
      console.error('News cache could not be saved; refreshed headlines are available in memory.', {
        code: error.code || 'UNKNOWN',
        message: error instanceof Error ? error.message : String(error),
      })
    }
    console.info('News feed refreshed', { stories: items.length })
    return news
  })()

  try {
    return await refreshInProgress
  } finally {
    refreshInProgress = undefined
  }
}

async function getNews() {
  await loadCache()
  if (Date.now() - lastRefreshAttempt >= CACHE_MINUTES * 60 * 1000) {
    return refreshNews()
  }
  return news
}

async function getFeedDebugInfo() {
  const currentNews = await getNews()
  return { feeds: feedReports, stories: currentNews.items.length }
}

function startNewsRefresh() {
  void getNews().catch((error) => {
    console.error('Initial news refresh failed.', {
      message: error instanceof Error ? error.message : String(error),
    })
  })

  const timer = setInterval(() => {
    void refreshNews().catch((error) => {
      console.error('Scheduled news refresh failed.', {
        message: error instanceof Error ? error.message : String(error),
      })
    })
  }, CACHE_MINUTES * 60 * 1000)
  timer.unref()
}

module.exports = { getFeedDebugInfo, getNews, startNewsRefresh }
