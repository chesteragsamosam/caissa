<script setup lang="ts">
import { brand } from '#shared/brand'
import { getService, services, serviceSlugs } from '#shared/services'
import { solutions } from '#shared/solutions'

definePageMeta({
  key: route => route.path,
  validate: route => typeof route.params.slug === 'string' && serviceSlugs.includes(route.params.slug),
})

const route = useRoute()
const slug = String(route.params.slug)
const service = getService(slug)
if (!service) throw createError({ statusCode: 404, statusMessage: 'Service not found' })

/** The AI page carries the live demonstrations; the others do not. */
const isAi = slug === 'ai-solutions'

const related = computed(() => solutions.filter(s => s.service === slug))
const others = computed(() => services.filter(s => s.slug !== slug))

const { siteUrl, organizationId } = useJsonLd()
const path = `/services/${slug}/`

/** Page titles lead with the keyword a client would actually search for. */
const titles: Record<string, { title: string, description: string }> = {
  'web-software-development': {
    title: 'Custom Web Application & Software Development | CAISSA',
    description: 'Custom web applications, business management systems, booking and reservation platforms, e-commerce, customer portals and API development for businesses in the Philippines and abroad.',
  },
  'ai-solutions': {
    title: 'AI Integration & Intelligent Solutions | CAISSA',
    description: 'AI assistants, chatbots, intelligent search, document processing and workflow automation, added to business software where they remove real work. Try four live demonstrations.',
  },
  'it-infrastructure': {
    title: 'IT Infrastructure, Cloud & System Integration | CAISSA',
    description: 'Cloud deployment, server configuration, database management, third-party integrations, application maintenance and system monitoring for business software.',
  },
  'technology-consulting': {
    title: 'Technology Consulting & System Architecture | CAISSA',
    description: 'Technical planning, system architecture, digital transformation, software modernisation and independent IT solution assessment for businesses planning a build.',
  },
}

const meta = titles[slug] ?? {
  title: `${service.title} | ${brand.name}`,
  description: service.outcome,
}

usePageSeo({
  title: meta.title,
  description: meta.description,
  path,
  crumb: service.title,
  graph: [{
    '@type': 'Service',
    '@id': `${siteUrl}${path}#service`,
    'url': `${siteUrl}${path}`,
    'name': service.title,
    'description': service.intro,
    'serviceType': service.title,
    'provider': { '@id': organizationId },
    'areaServed': [{ '@type': 'Country', 'name': 'Philippines' }, 'Worldwide'],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': `${service.title} capabilities`,
      'itemListElement': service.items.map(item => ({
        '@type': 'Offer',
        'itemOffered': { '@type': 'Service', 'name': item, 'provider': { '@id': organizationId } },
      })),
    },
  }],
})
</script>

<template>
  <main id="main">
    <section class="on-dark relative isolate overflow-hidden">
      <SiteParticles />
      <div class="section-wrap pb-14 pt-13 lg:pb-18 lg:pt-20">
        <div data-quiet>
          <p class="eyebrow">
            <NuxtLink to="/services/" class="transition-colors hover:text-white">Services</NuxtLink>
            <span v-if="service.tier === 'secondary'" class="text-haze-dim"> · Additional capability</span>
          </p>
          <h1 class="display max-w-[50rem]">{{ service.title }}</h1>
          <p class="lede mt-6 !max-w-[43.75rem]">{{ service.intro }}</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-3.5">
            <NuxtLink to="/#quote" class="btn btn-primary">Start a project</NuxtLink>
            <NuxtLink v-if="isAi" to="#demos" class="btn btn-ghost">Try the live demos</NuxtLink>
            <NuxtLink v-else to="/portfolio/" class="btn btn-ghost">See the portfolio</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-wrap grid gap-9 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p class="eyebrow">What we build</p>
          <h2 class="h2">{{ service.outcome }}</h2>
        </div>
        <ul class="grid gap-3.5 sm:grid-cols-2 lg:gap-4">
          <li v-for="item in service.items" :key="item" class="card !p-5 flex items-center gap-3.5">
            <SiteIcon :name="service.icon" :size="20" class="shrink-0 text-accent" />
            <span class="font-semibold">{{ item }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="section-s bg-cloud">
      <div class="section-wrap grid gap-9 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p class="eyebrow">When people call us</p>
          <h2 class="h2">Typical starting points.</h2>
        </div>
        <ul class="divide-y divide-line-strong border-y border-line-strong text-[1.0625rem] text-mute">
          <li v-for="point in service.startingPoints" :key="point" class="flex gap-3.5 py-4.5">
            <svg class="mt-1.5 shrink-0 text-accent" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 9.5l3.2 3.2L14 5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>{{ point }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- The live AI demonstrations only appear on the AI service page. -->
    <template v-if="isAi">
      <SiteDemoGallery />
      <SiteWork />
    </template>

    <section v-if="related.length" class="section">
      <div class="section-wrap">
        <p class="eyebrow">Solutions</p>
        <h2 class="h2 mb-8 lg:mb-11">What this looks like in a business.</h2>
        <ul class="grid gap-4 md:grid-cols-2 lg:gap-5.5 xl:grid-cols-3">
          <li v-for="item in related" :key="item.id" class="card flex flex-col">
            <span class="icon-tile"><SiteIcon :name="item.icon" /></span>
            <h3 class="h3 mt-5">{{ item.problem }}</h3>
            <p class="mt-3 text-mute">{{ item.build }}</p>
            <p class="mt-auto border-t border-line pt-4.5 text-[0.9375rem] font-semibold">{{ item.outcome }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section-s" :class="related.length ? 'bg-cloud' : ''">
      <div class="section-wrap">
        <h2 class="col-head">Other services</h2>
        <ul class="grid gap-3.5 sm:grid-cols-3 lg:gap-4">
          <li v-for="other in others" :key="other.slug">
            <NuxtLink
              :to="`/services/${other.slug}/`"
              class="card !bg-surface flex h-full items-center gap-3.5 transition-colors hover:border-accent"
            >
              <SiteIcon :name="other.icon" :size="21" class="shrink-0 text-accent" />
              <span class="font-semibold">{{ other.navLabel }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <SiteContact />
  </main>
</template>
