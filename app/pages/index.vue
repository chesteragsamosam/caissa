<script setup lang="ts">
import { demos } from '#shared/demos'
import { profile } from '#shared/profile'

definePageMeta({ heroTone: 'dark' })

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl.replace(/\/+$/, '')
const canonicalUrl = `${siteUrl}/`
const ogImageUrl = `${siteUrl}/og-image.png`

const pageTitle = `${profile.name}: AI-Powered Websites, Chatbots & Automation for Businesses`
const pageDescription = 'AI websites and chat assistants that answer customers, book tables, and qualify leads. Try four live AI demos on this page, then get a free quote.'

const { personSchema, websiteSchema, profilePageSchema, serviceSchema } = useJsonLd()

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
      'provider': { '@id': `${siteUrl}/#person` },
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
  ogTitle: `${profile.name}: AI websites and assistants for your business`,
  ogDescription: pageDescription,
  ogType: 'website',
  ogUrl: canonicalUrl,
  ogImage: ogImageUrl,
  ogImageSecureUrl: ogImageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${profile.name}: AI websites and assistants`,
  ogSiteName: profile.name,
  ogLocale: 'en_US',
  twitterCard: 'summary_large_image',
  twitterTitle: `${profile.name}: AI websites and assistants for your business`,
  twitterDescription: pageDescription,
  twitterImage: ogImageUrl,
  twitterImageAlt: `${profile.name}: AI websites and assistants`,
})

useHead({
  link: [
    { rel: 'canonical', href: canonicalUrl },
  ],
  meta: [
    {
      name: 'keywords',
      content: 'AI website, AI chatbot for business, live AI chatbot demo, AI receptionist, restaurant reservation chatbot, ecommerce AI shopping assistant, real estate lead qualification chatbot, AI docs copilot, Tagalog AI chatbot, white-label AI chatbot for agencies, AI automation Philippines, Chester Agsamosam',
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify([personSchema, websiteSchema, profilePageSchema, serviceSchema, demosSchema, faqSchema]),
    },
  ],
})
</script>

<template>
  <main id="main">
    <SiteHero />
    <SiteAudiences />
    <SiteDemoGallery />
    <SiteServices />
    <SiteProcess />
    <SiteProof />
    <SiteFaq />
    <SiteContact />
  </main>
</template>
