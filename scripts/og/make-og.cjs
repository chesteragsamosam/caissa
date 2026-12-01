/* Rebuilds the Open Graph share images in public/.

   Run after any change to the mark or to a demo title:
     node scripts/og/make-og.cjs
   Needs Playwright's Chromium and network access to Google Fonts; it refuses
   to write anything if Outfit fails to load, rather than shipping a fallback
   face. Headlines are read from shared/demos and the about page, so these
   images stay in step with the site instead of being retyped here. */
const { chromium } = require('playwright')
const fs = require('node:fs')
const path = require('node:path')

const repo = path.resolve(__dirname, '..', '..')
const OUT = path.join(repo, 'public')
const lockup = fs.readFileSync(path.join(repo, 'public/brand/svg/caissa-logo-horizontal-descriptor-reversed.svg'), 'utf8')

const demo = f => {
  const s = fs.readFileSync(path.join(repo, 'shared/demos', f + '.ts'), 'utf8')
  return s.match(/slug: '[^']+'[\s\S]{0,200}?title: '([^']+)'/)[1]
}

// One card per live demo, plus the about page. The seed picks that card's
// board, so each image keeps its own pattern between rebuilds.
const demoSeeds = {
  'ai-receptionist': 7,
  'clinic-desk': 13,
  'resort-desk': 17,
  'aircon-quote': 19,
  'school-advisor': 23,
  'shop-assistant': 11,
  'cargo-tracker': 29,
  'docs-copilot': 9,
  'policy-copilot': 31,
  'it-helpdesk': 37,
  'lead-agent': 5,
  'hr-screener': 41,
}

const pages = [
  { file: 'og/about.png', eyebrow: 'About', head: 'A small IT practice from Lipa City, Philippines.', seed: 3 },
  ...Object.entries(demoSeeds).map(([slug, seed]) => ({
    file: `og/${slug}.png`,
    eyebrow: 'Live AI demo',
    head: demo(slug),
    seed,
  })),
]

// A small deterministic PRNG, so each image gets its own board but rebuilds
// identically every time.
function rng(seed) {
  let s = seed * 9301 + 49297
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
}

function board(seed) {
  const r = rng(seed)
  const S = 72, cols = Math.ceil(1200 / S) + 1, rows = 3
  const tints = ['#1662F0', '#17336A', '#112A55', '#1D3B6E']
  let out = ''
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const v = r()
      if (v < 0.42) continue
      const fill = tints[Math.floor(r() * tints.length)]
      out += `<rect x="${x * S}" y="${430 + y * S}" width="${S}" height="${S}" fill="${fill}" opacity="${(0.35 + r() * 0.65).toFixed(2)}"/>`
    }
  }
  // the circuit line: in from the left, one step, out to the right
  const y1 = 470 + Math.round(r() * 60)
  const y2 = y1 + 72
  const kx = 360 + Math.round(r() * 320)
  out += `<path d="M0 ${y1}H${kx}L${kx + 56} ${y2}H1200" fill="none" stroke="#12B8E8" stroke-width="4"/>`
  out += `<circle cx="${kx}" cy="${y1}" r="9" fill="#12B8E8"/>`
  return out
}

const page = (p) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&display=swap" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;overflow:hidden;background:#0B1F44;font-family:Outfit,sans-serif;position:relative}
  svg.bg{position:absolute;inset:0}
  .inner{position:relative;padding:58px 64px;display:flex;flex-direction:column;gap:30px}
  .lk{width:344px;display:block}
  .eyebrow{font-size:19px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#12B8E8}
  h1{font-size:58px;line-height:1.14;font-weight:800;letter-spacing:-.02em;color:#fff;max-width:820px}
</style></head><body>
  <svg class="bg" width="1200" height="630" viewBox="0 0 1200 630">${board(p.seed)}</svg>
  <div class="inner">
    ${lockup.replace('<svg', '<svg class="lk"')}
    <div style="display:flex;flex-direction:column;gap:18px">
      <p class="eyebrow">${p.eyebrow}</p>
      <h1>${p.head}</h1>
    </div>
  </div>
</body></html>`

// The home card keeps its own layout: text left, board card right.
const home = () => `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&display=swap" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;overflow:hidden;background:#0B1F44;font-family:Outfit,sans-serif;
       display:grid;grid-template-columns:600px 600px;align-items:center}
  .left{padding:0 0 0 64px;display:flex;flex-direction:column;gap:34px}
  .lk{width:330px;display:block}
  h1{font-size:54px;line-height:1.08;font-weight:800;letter-spacing:-.022em;color:#fff}
  p.sub{font-size:23px;line-height:1.45;color:#B9CCEC;max-width:470px}
  .card{position:relative;width:496px;height:386px;margin-left:8px;background:#112A55;border-radius:22px;overflow:hidden}
  .pills{position:absolute;top:26px;left:30px;display:flex;gap:40px;font-size:18px;font-weight:700;color:#9BE6FF}
  .chip{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:10px;
        background:#1662F0;border-radius:13px;padding:11px 16px;font-size:16px;font-weight:700;color:#fff;z-index:2}
  .chip svg{width:22px;height:22px;display:block}
  .foot{position:absolute;left:30px;bottom:24px;font-size:17px;font-weight:700;color:#fff}
</style></head><body>
  <div class="left">
    ${lockup.replace('<svg', '<svg class="lk"')}
    <h1>Systems that think<br>three moves ahead.</h1>
    <p class="sub">Software, systems, AI and automation for growing businesses.</p>
  </div>
  <div class="card">
    <svg width="496" height="386" viewBox="0 0 496 386" style="position:absolute;inset:0">
      ${(() => { const r = rng(21); let o = ''
        for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++) {
          if ((x + y) % 2) continue
          o += `<rect x="${x * 72}" y="${66 + y * 72}" width="72" height="72" fill="#17336A" opacity="${(0.45 + r() * 0.5).toFixed(2)}"/>` }
        o += '<path d="M24 150H300L344 194H472" fill="none" stroke="#12B8E8" stroke-width="4"/>'
        o += '<path d="M24 268H196L240 224H472" fill="none" stroke="#12B8E8" stroke-width="4" opacity=".55"/>'
        o += '<circle cx="300" cy="150" r="8" fill="#12B8E8"/><circle cx="196" cy="268" r="8" fill="#12B8E8"/>'
        return o })()}
    </svg>
    <div class="pills"><span>Software</span><span>Systems</span><span>AI</span><span>Automation</span></div>
    <div class="chip"><svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="32" y="32" width="28" height="28" rx="4" fill="#EEF4FF"/>
      <rect x="60" y="32" width="28" height="28" rx="4" fill="#12B8E8"/>
      <rect x="32" y="60" width="28" height="28" rx="4" fill="#12B8E8"/>
      <rect x="60" y="60" width="28" height="28" rx="4" fill="#EEF4FF"/>
    </svg><span>CAISSA</span></div>
    <div class="foot">Chester Agsamosam · Lipa City, Philippines</div>
  </div>
</body></html>`

async function main() {
  const browser = await chromium.launch()
  const shot = async (html, file) => {
    const p = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
    await p.setContent(html, { waitUntil: 'networkidle' })
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(350)
    const used = await p.evaluate(() => document.fonts.check('800 58px Outfit'))
    if (!used) throw new Error('Outfit did not load — refusing to ship a fallback font')
    fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true })
    await p.screenshot({ path: path.join(OUT, file) })
    await p.close()
    console.log('wrote', file)
  }
  for (const p of pages) await shot(page(p), p.file)
  await shot(home(), 'og-image.png')
  await browser.close()
}
main().catch(e => { console.error(e); process.exit(1) })
