<script setup lang="ts">
import { brand } from '#shared/brand'
import { demos } from '#shared/demos'
import { profile } from '#shared/profile'

const { siteUrl, organizationId } = useJsonLd()

// The live demos sit in the home page carousel; each has a deep link that
// opens its slide.
const demosSchema = {
  '@type': 'ItemList',
  '@id': `${siteUrl}/#demos`,
  'name': 'CAISSA live AI demos',
  'description': 'Twelve working AI assistants, each set up for a fictional business, that visitors can chat with on the home page.',
  'url': `${siteUrl}/#demos`,
  'numberOfItems': demos.length,
  'itemListElement': demos.map((d, i) => ({
    '@type': 'ListItem',
    'position': i + 1,
    'item': {
      '@type': 'Service',
      '@id': `${siteUrl}/work/${d.slug}/#service`,
      'url': `${siteUrl}/work/${d.slug}/`,
      'name': d.title,
      'description': d.summary,
      'serviceType': 'AI chat assistant',
      'audience': { '@type': 'BusinessAudience', 'name': d.audienceLabel },
      'provider': { '@id': organizationId },
    },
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
  title: 'CAISSA | IT Services, Software and AI in the Philippines',
  shareTitle: `${brand.name}: ${brand.tagline}`,
  description: 'CAISSA Information Technology Services builds software, cloud systems, AI assistants and automation. Based in Lipa City, Philippines. Try twelve live AI demos.',
  path: '/',
  graph: [demosSchema, faqSchema],
})
</script>

<template>
  <main id="main">
    <SiteHero />
    <SiteToolbelt />
    <SiteServices />
    <SiteWork />
    <SiteDemoGallery />
    <SiteProcess />
    <SiteStats />
    <SiteFaq />
    <SiteStatement />
    <SiteContact />
  </main>
</template>
