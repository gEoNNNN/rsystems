import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const BASE = 'http://localhost:5173'
const OUT = 'manual-utilizare/img'
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'

mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: 'new',
  args: ['--window-size=1440,900'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })
await page.evaluateOnNewDocument(() => {
  localStorage.setItem('cookieConsent', 'accepted')
  localStorage.setItem('rsistems.cookie', 'accepted')
})

async function annotate(marks) {
  await page.evaluate(marks => {
    document.querySelectorAll('.shot-marker').forEach(el => el.remove())
    for (const m of marks) {
      const el = document.querySelector(m.sel)
      if (!el) continue
      const r = el.getBoundingClientRect()
      el.style.outline = '3px solid #e11d48'
      el.style.outlineOffset = '3px'
      const badge = document.createElement('div')
      badge.className = 'shot-marker'
      badge.textContent = String(m.n)
      Object.assign(badge.style, {
        position: 'fixed',
        left: `${r.left + r.width / 2 - 16}px`,
        top: `${Math.max(4, r.top - 38)}px`,
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        background: '#e11d48',
        color: '#fff',
        fontSize: '18px',
        fontWeight: '700',
        fontFamily: 'Arial, sans-serif',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: '999999',
        boxShadow: '0 2px 8px rgba(0,0,0,.4)',
      })
      document.body.appendChild(badge)
    }
  }, marks)
  await new Promise(r => setTimeout(r, 200))
}

async function clearMarks() {
  await page.evaluate(() => {
    document.querySelectorAll('.shot-marker').forEach(el => el.remove())
    document.querySelectorAll('*').forEach(el => { if (el.style.outline.includes('e11d48')) el.style.outline = '' })
  })
}

const shot = async name => page.screenshot({ path: `${OUT}/${name}` })

// 1. Login page
await page.goto(`${BASE}/admin`, { waitUntil: 'networkidle0' })
await new Promise(r => setTimeout(r, 800))
await annotate([{ sel: '.admin-login-input', n: 1 }, { sel: '.admin-submit', n: 2 }])
await shot('01-admin-login.png')
await clearMarks()

// 2. Login with real password (typed)
await page.type('.admin-login-input', 'rs2026adminpass@')
await page.click('.admin-submit')
await new Promise(r => setTimeout(r, 800))
await page.evaluate(() => window.scrollTo(0, 0))
await annotate([
  { sel: '.admin-actions .admin-submit', n: 1 },
  { sel: '.admin-actions .admin-submit--ghost', n: 2 },
])
await shot('02-admin-content.png')
await clearMarks()

// 3. Products section — scroll to it
await page.evaluate(() => {
  const cards = document.querySelectorAll('.admin-card')
  cards[cards.length - 1].scrollIntoView({ block: 'start' })
})
await new Promise(r => setTimeout(r, 400))
await annotate([
  { sel: '.admin-product-form', n: 1 },
  { sel: '.admin-products-list .admin-product-btn--del', n: 2 },
])
await shot('03-admin-products.png')
await clearMarks()

// 3b. Products export buttons — scroll to bottom of products card
await page.evaluate(() => {
  const cards = document.querySelectorAll('.admin-card')
  cards[cards.length - 1].scrollIntoView({ block: 'end' })
})
await new Promise(r => setTimeout(r, 400))
await annotate([
  { sel: '.admin-card:nth-of-type(2) .admin-actions .admin-submit--ghost', n: 3 },
  { sel: '.admin-card:nth-of-type(2) .admin-actions .admin-submit--danger', n: 4 },
])
await shot('03b-admin-products-export.png')
await clearMarks()

// 4. Admin bar on homepage
await page.goto(BASE, { waitUntil: 'networkidle0' })
await new Promise(r => setTimeout(r, 1200))
await annotate([
  { sel: '.cms-bar .cms-bar-btn', n: 1 },
])
await page.evaluate(() => { document.querySelector('.cms-bar-info')?.scrollIntoView({ block: 'end' }) })
await shot('04-admin-bar.png')
await clearMarks()

// 5. Edit mode ON — click toggle, show editable text on homepage
await page.click('.cms-bar .cms-bar-btn')
await new Promise(r => setTimeout(r, 500))
await page.evaluate(() => window.scrollTo(0, 0))
await new Promise(r => setTimeout(r, 400))
await annotate([
  { sel: '.cms-editable', n: 1 },
  { sel: '.cms-bar .cms-bar-btn', n: 2 },
])
await shot('05-edit-mode.png')
await clearMarks()

// 6. Editable image on homepage
await page.evaluate(() => { document.querySelector('.cms-img-btn')?.scrollIntoView({ block: 'center' }) })
await new Promise(r => setTimeout(r, 400))
await annotate([{ sel: '.cms-img-btn', n: 1 }])
await shot('06-edit-image.png')
await clearMarks()

// 7. Magazin page in edit mode
await page.goto(`${BASE}/magazin`, { waitUntil: 'networkidle0' })
await new Promise(r => setTimeout(r, 800))
await annotate([
  { sel: '.magazin-card-price .cms-editable', n: 1 },
  { sel: '.cms-img-btn', n: 2 },
])
await shot('07-magazin-edit.png')
await clearMarks()

await browser.close()
console.log('Done — screenshots in manual-utilizare/img/')
