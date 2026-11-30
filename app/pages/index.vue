<script setup lang="ts">
import { brand } from '#shared/brand'
import { demos } from '#shared/demos'
import { profile } from '#shared/profile'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl.replace(/\/+$/, '')
const canonicalUrl = `${siteUrl}/`
const ogImageUrl = `${siteUrl}/og-image.png`

const pageTitle = `${brand.fullName}: Software, Systems, AI & Automation`
const pageDescription = 'CAISSA builds software, systems, AI assistants and automation for growing businesses. Try four live AI demos on this page, then get a free quote.'

const { personSchema, websiteSchema, serviceSchema } = useJsonLd()

// The live demos sit in the home page carousel; each has a deep link that
// opens its slide.
const demosSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${siteUrl}/#demos`,
  'name': 'Live AI demos',
  'description': 'Four working AI assistants, each set up for a fictional business, that visitors can chat with on the home page.',
  'url': `${siteUrl}/#demos`,
  'numberOfItems': demos.length,
  'itemListElement': demos.map((d, i) => ({
    '@type': 'ListItem',
    'position': i + 1,
    'url': `${siteUrl}/?demo=${d.slug}#demos`,
    'item': {
      '@type': 'Service',
      'name': d.title,
      'description': d.summary,
      'serviceType': 'AI chat assistant',
      'audience': { '@type': 'BusinessAudience', 'name': d.audienceLabel },
      'provider': { '@id': `${siteUrl}/#service` },
    },
  })),
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'mainEntity': profile.faq.map(item => ({
    '@type': 'Question',
    'name': item.q,
    'acceptedAnswer': { '@type': 'Answer', 'text': item.a },
  })),
}

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  author: profile.name,
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  ogTitle: `${brand.name}: ${brand.tagline}`,
  ogDescription: pageDescription,
  ogType: 'website',
  ogUrl: canonicalUrl,
  ogImage: ogImageUrl,
  ogImageSecureUrl: ogImageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${brand.fullName}: ${brand.tagline}`,
  ogSiteName: brand.fullName,
  ogLocale: 'en_US',
  twitterCard: 'summary_large_image',
  twitterTitle: `${brand.name}: ${brand.tagline}`,
  twitterDescription: pageDescription,
  twitterImage: ogImageUrl,
  twitterImageAlt: `${brand.fullName}: ${brand.tagline}`,
})

useHead({
  link: [
    { rel: 'canonical', href: canonicalUrl },
  ],
  meta: [
    {
      name: 'keywords',
      content: 'CAISSA, CAISSA Information Technology Services, IT services Philippines, custom software, cloud infrastructure, AI website, AI chatbot for business, live AI chatbot demo, AI receptionist, restaurant reservation chatbot, ecommerce AI shopping assistant, real estate lead qualification chatbot, AI docs copilot, Tagalog AI chatbot, white-label AI chatbot for agencies, AI automation Philippines, Chester Agsamosam',
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify([serviceSchema, personSchema, websiteSchema, demosSchema, faqSchema]),
    },
  ],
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
    <SiteStatement />
    <SiteFaq />
    <SiteContact />
  </main>
</template>
