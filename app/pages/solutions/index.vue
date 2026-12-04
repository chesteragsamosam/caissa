<script setup lang="ts">
import { getService } from '#shared/services'
import { solutions } from '#shared/solutions'

const { siteUrl } = useJsonLd()

usePageSeo({
  title: 'Solutions | Business Systems That Replace Manual Work | CAISSA',
  description: 'Centralised management systems, online booking platforms, inventory and sales digitisation, customer self-service portals, application integration and process automation for growing businesses.',
  path: '/solutions/',
  crumb: 'Solutions',
  graph: [{
    '@type': 'ItemList',
    '@id': `${siteUrl}/solutions/#list`,
    'name': 'Business problems CAISSA solves',
    'numberOfItems': solutions.length,
    'itemListElement': solutions.map((solution, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'name': solution.problem,
      'description': `${solution.build} ${solution.outcome}`,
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
          <p class="eyebrow">Solutions</p>
          <h1 class="display max-w-[50rem]">Start from the problem, not the technology.</h1>
          <p class="lede mt-6 !max-w-[41.25rem]">
            Most projects begin with a business goal: take bookings online, get the month-end
            numbers in one place, let customers serve themselves. These are the situations we are
            most often called about, and what we build for each one.
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-wrap space-y-4 lg:space-y-5.5">
        <article
          v-for="(item, i) in solutions"
          :key="item.id"
          class="card grid gap-6 lg:grid-cols-[auto_1fr_1fr] lg:items-start lg:gap-10 lg:!p-9"
        >
          <div class="flex items-center gap-4 lg:block">
            <span class="icon-tile !h-13 !w-13"><SiteIcon :name="item.icon" :size="26" /></span>
            <span class="text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-dim lg:mt-3 lg:block">
              0{{ i + 1 }}
            </span>
          </div>

          <div>
            <h2 class="h3">{{ item.problem }}</h2>
            <p class="mt-3 text-mute">{{ item.build }}</p>
          </div>

          <div class="border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <h3 class="col-head !mb-2">What changes</h3>
            <p class="font-semibold">{{ item.outcome }}</p>
            <NuxtLink
              v-if="getService(item.service)"
              :to="`/services/${item.service}/`"
              class="link mt-4 inline-block text-[0.9375rem]"
            >
              {{ getService(item.service)!.navLabel }}
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <SitePortfolio :limit="4" show-link />
    <SiteProcess />
    <SiteContact />
  </main>
</template>
