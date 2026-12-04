<script setup lang="ts">
import { brand } from '#shared/brand'
import { profile } from '#shared/profile'
import { services } from '#shared/services'
import { solutions } from '#shared/solutions'

const { siteUrl, organizationId } = useJsonLd()

/** The four service categories, in the order the page presents them. */
const servicesSchema = {
  '@type': 'ItemList',
  '@id': `${siteUrl}/#services`,
  'name': `${brand.name} services`,
  'description': 'Software development, AI, infrastructure and consulting services offered by CAISSA Information Technology Services.',
  'url': `${siteUrl}/#services`,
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
}

/** Problem/solution pairs, so search engines can match an intent to a service. */
const solutionsSchema = {
  '@type': 'ItemList',
  '@id': `${siteUrl}/#solutions`,
  'name': 'Business problems CAISSA solves',
  'url': `${siteUrl}/solutions/`,
  'numberOfItems': solutions.length,
  'itemListElement': solutions.map((solution, i) => ({
    '@type': 'ListItem',
    'position': i + 1,
    'name': solution.problem,
    'description': `${solution.build} ${solution.outcome}`,
  })),
}

const faqSchema = {
  '@type': 'FAQPage',
  '@id': `${siteUrl}/#faq`,
  'mainEntity': profile.faq.map(item => ({
    '@type': 'Question',
    'name': item.q,
    'acceptedAnswer': { '@type': 'Answer', 'text': item.a },
  })),
}

usePageSeo({
  title: 'Software Development & IT Solutions Philippines | CAISSA',
  shareTitle: `${brand.name}: ${brand.tagline}`,
  description: 'CAISSA builds custom web applications, business management systems, booking platforms, e-commerce sites and APIs for businesses in the Philippines and abroad, with AI integration where it adds real value.',
  path: '/',
  graph: [servicesSchema, solutionsSchema, faqSchema],
})
</script>

<template>
  <main id="main">
    <SiteHero />
    <SiteToolbelt />
    <SiteServices />
    <SiteSolutions :limit="6" show-link />
    <SitePortfolio :limit="4" :max-features="2" show-link />
    <SiteAiCapability />
    <SiteProcess />
    <SiteWhyCaissa />
    <SiteStats />
    <SiteFaq />
    <SiteStatement />
    <SiteContact />
  </main>
</template>
