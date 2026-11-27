import { useEffect } from 'react'
import { apiBaseUrl } from '../api'
import { starterNews, type NewsItem } from '../data/news'
import { mountVisualScenes } from '../visuals'

type NewsResponse = {
  items: NewsItem[]
  updated?: string
  starter?: boolean
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]!)
}

function formatTime(value?: string | null) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  const seconds = (date.getTime() - Date.now()) / 1000
  const absoluteSeconds = Math.abs(seconds)
  const relativeTime = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  if (absoluteSeconds < 3600) return relativeTime.format(Math.round(seconds / 60), 'minute')
  if (absoluteSeconds < 86400) return relativeTime.format(Math.round(seconds / 3600), 'hour')
  if (absoluteSeconds < 86400 * 14) return relativeTime.format(Math.round(seconds / 86400), 'day')
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

function mountSiteInteractions() {
  const cleanup: Array<() => void> = []
  cleanup.push(mountVisualScenes())

  const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle')
  const nav = document.getElementById('main-nav')
  if (toggle && nav) {
    const setOpen = (open: boolean) => {
      toggle.setAttribute('aria-expanded', String(open))
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu')
      nav.classList.toggle('is-open', open)
    }
    const toggleMenu = () => setOpen(toggle.getAttribute('aria-expanded') !== 'true')
    const closeMenu = () => setOpen(false)
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
    }
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!nav.classList.contains('is-open')) return
      if (event.target instanceof Node && !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu()
    }
    const closeOnWideScreen = () => {
      if (window.innerWidth > 860) closeMenu()
    }

    toggle.addEventListener('click', toggleMenu)
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu))
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('click', closeOnOutsideClick)
    window.addEventListener('resize', closeOnWideScreen)
    cleanup.push(() => {
      toggle.removeEventListener('click', toggleMenu)
      nav.querySelectorAll('a').forEach((link) => link.removeEventListener('click', closeMenu))
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('click', closeOnOutsideClick)
      window.removeEventListener('resize', closeOnWideScreen)
    })
  }

  const whySection = document.getElementById('why')
  if (whySection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const numbers = [...whySection.querySelectorAll<HTMLElement>('[data-count]')]
    const format = (value: number, decimals: number) => value.toLocaleString('en-IN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
    whySection.classList.add('w-js')
    numbers.forEach((element) => { element.textContent = format(0, Number(element.dataset.dec) || 0) })
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      observer.disconnect()
      whySection.classList.add('w-on')
      const start = performance.now()
      const animate = (now: number) => {
        const progress = Math.min(1, (now - start) / 1800)
        const eased = 1 - Math.pow(1 - progress, 3)
        numbers.forEach((element) => {
          element.textContent = format(
            Number(element.dataset.count) * eased,
            Number(element.dataset.dec) || 0,
          )
        })
        if (progress < 1) requestAnimationFrame(animate)
      }
      requestAnimationFrame(animate)
    }, { threshold: 0.25 })
    observer.observe(whySection)
    cleanup.push(() => observer.disconnect())
  }

  const newsGrid = document.getElementById('newsGrid')
  const moreButton = document.getElementById('newsMore') as HTMLButtonElement | null
  const newsNote = document.getElementById('newsNote')
  const tabs = [...document.querySelectorAll<HTMLButtonElement>('.ntabs button')]
  if (newsGrid && moreButton && newsNote) {
    let items: NewsItem[] = []
    let filter = 'all'
    let shown = 9

    const renderNews = () => {
      const filtered = items.filter((item) => filter === 'all' || item.r === filter)
      if (!filtered.length) {
        newsGrid.innerHTML = '<p style="color:var(--muted)">No stories right now. Please check back soon.</p>'
        moreButton.hidden = true
        return
      }
      newsGrid.innerHTML = filtered.slice(0, shown).map((item) => (
        `<a class="nitem" href="${escapeHtml(item.u)}" target="_blank" rel="noopener nofollow">` +
        `<span class="meta"><span class="rg ${item.r === 'in' ? 'in">INDIA' : 'world">WORLD'}</span>${escapeHtml(formatTime(item.d))}</span>` +
        `<h3>${escapeHtml(item.t)}</h3><span class="src">${escapeHtml(item.s)} &#8599;</span></a>`
      )).join('')
      moreButton.hidden = filtered.length <= shown
    }

    const getNews = async (url: string): Promise<NewsResponse> => {
      const response = await fetch(url, { cache: 'no-store' })
      if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}.`)
      const data = await response.json() as NewsResponse
      if (!Array.isArray(data.items) || data.items.length === 0) {
        throw new Error(`${url} returned no news items.`)
      }
      return data
    }

    const loadNews = async () => {
      let data: NewsResponse
      try {
        data = await getNews(`${apiBaseUrl}/api/news`)
      } catch (liveError) {
        console.warn('AI news: Node feed endpoint failed, trying news.json.', liveError)
        try {
          data = await getNews('/news.json')
        } catch (fileError) {
          console.warn('AI news: news.json failed, using built-in headlines.', fileError)
          data = { starter: true, items: starterNews }
        }
      }
      items = data.items
      renderNews()
      if (data.updated && !data.starter) {
        newsNote.textContent = `Headlines update automatically from public news sources. Last updated ${formatTime(data.updated)}.`
      }
    }

    const handleTabClick = (event: Event) => {
      const button = event.currentTarget as HTMLButtonElement
      tabs.forEach((tab) => tab.setAttribute('aria-selected', String(tab === button)))
      filter = button.dataset.f || 'all'
      shown = 9
      renderNews()
    }
    const showMore = () => {
      shown += 9
      renderNews()
    }
    tabs.forEach((tab) => tab.addEventListener('click', handleTabClick))
    moreButton.addEventListener('click', showMore)
    void loadNews()
    const interval = window.setInterval(() => { void loadNews() }, 30 * 60 * 1000)
    cleanup.push(() => {
      window.clearInterval(interval)
      tabs.forEach((tab) => tab.removeEventListener('click', handleTabClick))
      moreButton.removeEventListener('click', showMore)
    })
  }

  const newsletterForm = document.getElementById('nlForm') as HTMLFormElement | null
  const newsletterMessage = document.getElementById('nlMsg')
  if (newsletterForm && newsletterMessage) {
    const timestamp = newsletterForm.elements.namedItem('ts') as HTMLInputElement | null
    const email = newsletterForm.elements.namedItem('email') as HTMLInputElement | null
    const consent = newsletterForm.elements.namedItem('consent') as HTMLInputElement | null
    if (timestamp) timestamp.value = String(Date.now())
    const submitNewsletter = async (event: SubmitEvent) => {
      event.preventDefault()
      if (!email || !consent) return
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        newsletterMessage.textContent = 'Please enter a valid email address.'
        email.focus()
        return
      }
      if (!consent.checked) {
        newsletterMessage.textContent = 'Please tick the box to agree to receive the newsletter.'
        return
      }
      newsletterMessage.textContent = 'Subscribing…'
      try {
        const response = await fetch(`${apiBaseUrl}/api/subscribe`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(newsletterForm).entries())),
        })
        let result: { message?: string; error?: string; ok?: boolean }
        try {
          result = await response.json() as { message?: string; error?: string; ok?: boolean }
        } catch {
          throw new Error('The server returned an invalid response. Please try again later.')
        }
        if (!response.ok || !result.ok) {
          throw new Error(result.error || result.message || 'We could not subscribe you. Please try again.')
        }
        newsletterMessage.textContent = result.message || 'Thank you. You are subscribed.'
        if (result.ok) newsletterForm.reset()
        if (timestamp) timestamp.value = String(Date.now())
      } catch (error) {
        newsletterMessage.textContent = error instanceof Error
          ? error.message
          : 'Unable to reach the newsletter service. Please try again later.'
      }
    }
    newsletterForm.addEventListener('submit', submitNewsletter)
    cleanup.push(() => newsletterForm.removeEventListener('submit', submitNewsletter))
  }

  return () => cleanup.reverse().forEach((dispose) => dispose())
}

export function SiteEffects() {
  useEffect(() => mountSiteInteractions(), [])
  return null
}
