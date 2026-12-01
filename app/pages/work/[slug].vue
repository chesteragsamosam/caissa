<script setup lang="ts">
import { brand, DEMO_DISCIPLINES } from '#shared/brand'
import { demoMeta, demos, isDemoSlug } from '#shared/demos'
import { profile } from '#shared/profile'

definePageMeta({
  key: route => route.path,
  validate: route => isDemoSlug(route.params.slug),
})

const route = useRoute()
const slug = route.params.slug
if (!isDemoSlug(slug)) throw createError({ statusCode: 404, statusMessage: 'Case study not found' })

const demo = demoMeta[slug]
const index = demos.findIndex(d => d.slug === slug)
// The three demos after this one, wrapping around, so the page suggests a
// handful rather than the whole set.
const others = Array.from({ length: 3 }, (_, n) => {
  const i = (index + n + 1) % demos.length
  return { demo: demos[i]!, pattern: i }
})
const audience = profile.audiences.find(a => a.id === demo.audience)!
// The demo gallery lives on the AI service page, not the home page.
const liveLink = { path: '/services/ai-solutions/', query: { demo: slug }, hash: '#demos' }

const facts = [
  { label: 'Business', value: `${demo.brand.name} (fictional)` },
  { label: 'Sector', value: demo.audienceLabel },
  { label: 'Languages', value: 'English, Filipino, Taglish' },
  { label: 'Services', value: DEMO_DISCIPLINES[slug].join(', ') },
]

const icons = ['nodes', 'cycle', 'shield', 'bars'] as const
const chats = [
  { label: 'In English', lines: demo.preview },
  { label: 'In Tagalog', lines: demo.previewFil },
]
const stack = [
  { group: 'Front end', items: ['Nuxt', 'TypeScript', 'Tailwind CSS'] },
  { group: 'Back end', items: ['Cloudflare Workers', 'OpenRouter', 'Model fallback'] },
  { group: 'Safeguards', items: ['Answers from its own content', 'Hand-off to a person', 'Server-side prompts'] },
]

const { siteUrl, organizationId } = useJsonLd()
const path = `/work/${slug}/`

usePageSeo({
  title: `${demo.title} | ${brand.name}`,
  description: `Live ${brand.name} demo: ${demo.summary.charAt(0).toLowerCase()}${demo.summary.slice(1)}`,
  path,
  image: `og/${slug}.png`,
  crumb: demo.title,
  graph: [{
    '@type': 'Service',
    '@id': `${siteUrl}${path}#service`,
    'url': `${siteUrl}${path}`,
    'name': demo.title,
    'description': demo.summary,
    'serviceType': 'AI chat assistant',
    'audience': { '@type': 'BusinessAudience', 'name': demo.audienceLabel },
    'provider': { '@id': organizationId },
    'areaServed': 'Worldwide',
  }],
})
</script>

<template>
  <main id="main">
    <section class="on-dark">
      <div class="section-wrap pb-10 pt-13 lg:pb-16 lg:pt-19">
        <p class="eyebrow">
          <NuxtLink to="/services/ai-solutions/" class="transition-colors hover:text-white">AI &amp; Intelligent Solutions</NuxtLink>
          <span class="text-haze-dim"> · Demonstration</span>
        </p>
        <h1 class="display max-w-[56.25rem] !text-[clamp(2.3125rem,4vw,3.5rem)]">{{ demo.title }}</h1>
        <p class="lede mt-6 !max-w-[43.75rem]">{{ demo.summary }}</p>
        <p class="mt-4 max-w-[43.75rem] text-[0.9375rem] text-haze-dim">
          Built around {{ demo.brand.name }}, a fictional business, which is what lets us publish it
          in full. Everything here runs for real, so you can try it before you commission one.
        </p>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-3.5">
          <NuxtLink :to="liveLink" class="btn btn-primary">Try it live</NuxtLink>
          <a href="#quote" class="btn btn-ghost">Get this for my business</a>
        </div>
      </div>
      <div class="section-wrap pb-14 lg:pb-18">
        <SiteBoardThumb :boards="3" :pattern="index" class="h-42 rounded-[0.875rem] ring-1 ring-navy-line lg:h-55" />
      </div>
    </section>

    <section class="section-s" aria-label="Project facts">
      <dl class="section-wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="f in facts" :key="f.label">
          <dt class="col-head !mb-2">{{ f.label }}</dt>
          <dd class="font-bold">{{ f.value }}</dd>
        </div>
      </dl>
    </section>

    <section class="section !pt-4 lg:!pt-8">
      <div class="section-wrap grid gap-6 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <p class="eyebrow">The problem</p>
          <h2 class="h2">{{ demo.pain || audience.pain }}</h2>
        </div>
        <div class="space-y-5 text-[1.0625rem] text-mute lg:pt-8">
          <p>{{ demo.problem }}</p>
        </div>
      </div>
    </section>

    <section class="section bg-cloud">
      <div class="section-wrap">
        <p class="eyebrow">What we built</p>
        <h2 class="h2 mb-8 lg:mb-11">What the assistant does.</h2>
        <ul class="grid gap-4 sm:grid-cols-2 lg:gap-6">
          <li v-for="(f, i) in demo.features" :key="f" class="card">
            <span class="icon-tile"><SiteIcon :name="icons[i % icons.length]!" /></span>
            <p class="h3 mt-5">{{ f }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="section-wrap">
        <p class="eyebrow">In conversation</p>
        <h2 class="h2 mb-8 lg:mb-11">It answers the way customers write.</h2>
        <div class="grid gap-4 lg:grid-cols-2 lg:gap-6">
          <figure v-for="c in chats" :key="c.label">
            <div class="dc flex min-h-84 flex-col overflow-hidden rounded-[1.25rem] ring-1 ring-line" :class="`theme-${demo.theme}`">
              <div class="dc-header flex items-center gap-3 px-4 py-3">
                <span class="dc-avatar grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold" aria-hidden="true"><span>{{ demo.brand.name.charAt(0) }}</span></span>
                <p class="dc-display truncate">{{ demo.brand.name }}</p>
              </div>
              <div class="dc-body flex flex-1 flex-col justify-end gap-2.5 px-4 py-5">
                <div v-for="(line, i) in c.lines" :key="i" class="bubble" :class="line.role === 'user' ? 'bubble-user dc-user' : 'bubble-bot dc-bot'">
                  <SiteMarkdown :content="line.content" />
                </div>
              </div>
            </div>
            <figcaption class="mt-3 text-sm text-dim">{{ c.label }} (scripted example)</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section-s bg-cloud">
      <div class="section-wrap">
        <h2 class="eyebrow">Under the hood</h2>
        <div class="mt-7 grid gap-7 sm:grid-cols-3 lg:gap-6">
          <div v-for="s in stack" :key="s.group">
            <h3 class="col-head">{{ s.group }}</h3>
            <ul class="flex flex-wrap gap-1.75">
              <li v-for="item in s.items" :key="item" class="pill !bg-white">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-wrap grid gap-6 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <p class="eyebrow">For your business</p>
          <h2 class="h2">Rebuilt around your content and tools.</h2>
        </div>
        <ul class="divide-y divide-line border-y border-line text-[1.0625rem] text-mute">
          <li v-for="item in demo.forYou" :key="item" class="flex gap-3.5 py-4.5">
            <svg class="mt-1.5 shrink-0 text-accent" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4 9.5l3.2 3.2L14 5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="section bg-cloud">
      <div class="section-wrap">
        <h2 class="h2 mb-8 lg:mb-11">Other demos.</h2>
        <div class="grid gap-4 md:grid-cols-3 lg:gap-6">
          <SiteWorkCard v-for="o in others" :key="o.demo.slug" :demo="o.demo" :pattern="o.pattern" compact />
        </div>
      </div>
    </section>

    <SiteContact :demo="slug" />
  </main>
</template>
