import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
const routes = ['/', '/about', '/contact', '/reviews', '/how-it-works', '/features', '/faq', '/privacy', '/terms', '/risk-disclosure', '/cookie-policy', '/disclaimer', '/signup', '/thank-you']
let issues = 0
for (const r of routes) {
  await p.goto('http://localhost:3210' + r, { waitUntil: 'domcontentloaded' })
  await p.waitForTimeout(250)
  const rows = await p.evaluate(() =>
    [...document.querySelectorAll('h1,h2,h3')].map((h) => ({ tag: h.tagName, size: Math.round(parseFloat(getComputedStyle(h).fontSize)), text: h.innerText.replace(/\s+/g, ' ').slice(0, 40) })),
  )
  for (const x of rows) {
    if (x.tag === 'H1' && x.size !== 52) { console.log('H1 not 52', r, x.size, x.text); issues++ }
    if (x.tag === 'H2' && x.size > 44) { console.log('H2 > 44', r, x.size, x.text); issues++ }
    if (x.tag === 'H3' && x.size > 30) { console.log('H3 > 30', r, x.size, x.text); issues++ }
  }
}
console.log(issues === 0 ? 'ALL HEADING SIZES OK' : 'issues: ' + issues)
await b.close()
