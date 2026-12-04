<script setup lang="ts">
import { brand } from '#shared/brand'
import { services } from '#shared/services'

const { siteUrl, organizationId } = useJsonLd()

usePageSeo({
  title: 'Services | Custom Software, Web Apps & IT Solutions | CAISSA',
  description: 'Custom web application development, business management systems, e-commerce, APIs, cloud infrastructure, integrations, technology consulting and AI integration from CAISSA in Lipa City, Philippines.',
  path: '/services/',
  crumb: 'Services',
  graph: [{
    '@type': 'ItemList',
    '@id': `${siteUrl}/services/#list`,
    'name': `${brand.name} services`,
    'numberOfItems': services.length,
    'itemListElement': services.map((service, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'item': {
        '@type': 'Service',
        '@id': `${siteUrl}/services/${service.slug}/#service`,
        'url': `${siteUrl}/services/${service.slug}/`,
        'name': service.title,
        'description': service.outcome,
        'provider': { '@id': organizationId },
      },
    })),
  }],
})
</script>

<template>
  <main id="main">
    <section class="on-dark relative isolate overflow-hidden">
      <SiteParticles />
      <div class="section-wrap pb-14 pt-13 lg:pb-18 lg:pt-20">
        <div data-quiet>
          <p class="eyebrow">Services</p>
          <h1 class="display max-w-[50rem]">Everything it takes to get your software built and keep it running.</h1>
          <p class="lede mt-6 !max-w-[41.25rem]">
            Four categories of work. Most clients start with an application or a business system,
            then add the infrastructure, AI features and support around it as they grow.
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-wrap space-y-4 lg:space-y-6">
        <article
          v-for="(service, i) in services"
          :key="service.slug"
          class="rounded-[1.0625rem] p-6 lg:rounded-[1.25rem] lg:p-10"
          :class="service.tier === 'primary' ? 'bg-cloud ring-1 ring-line-strong' : 'border border-line bg-surface'"
        >
          <div class="grid gap-7 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <div>
              <div class="flex items-center gap-3.5">
                <span
                  class="icon-tile"
                  :class="service.tier === 'primary' && '!h-13 !w-13 !bg-accent !text-white'"
                >
                  <SiteIcon :name="service.icon" :size="service.tier === 'primary' ? 26 : 23" />
                </span>
                <span v-if="service.tier === 'primary'" class="pill !bg-accent/12 !text-accent">Primary service</span>
                <span v-else class="text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-dim">
                  0{{ i + 1 }}
                </span>
              </div>

              <h2 class="h2 mt-5 !text-[clamp(1.4375rem,2.3vw,1.9375rem)]">{{ service.title }}</h2>
              <p class="mt-3.5 text-[1.0625rem] text-mute">{{ service.intro }}</p>

              <h3 class="col-head mt-7">Typical starting points</h3>
              <ul class="space-y-2">
                <li v-for="point in service.startingPoints" :key="point" class="flex items-start gap-2.5 text-[0.9375rem] text-mute">
                  <svg class="mt-1.5 shrink-0 text-accent" width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  {{ point }}
                </li>
              </ul>

              <NuxtLink
                :to="`/services/${service.slug}/`"
                class="btn btn-s mt-7"
                :class="service.tier === 'primary' ? 'btn-primary' : 'btn-quiet'"
              >
                {{ service.title }} in detail
              </NuxtLink>
            </div>

            <div class="lg:self-center">
              <h3 class="col-head">What we build</h3>
              <ul class="grid gap-x-7 gap-y-2.5 sm:grid-cols-2">
                <li v-for="item in service.items" :key="item" class="flex items-start gap-2.5 text-[0.96875rem] font-medium">
                  <svg class="mt-1.5 shrink-0 text-accent" width="17" height="17" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M4 9.5l3.2 3.2L14 5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>

    <SiteProcess />
    <SiteContact />
  </main>
</template>
