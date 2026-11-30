<script setup lang="ts">
import { brand } from '#shared/brand'
import { profile } from '#shared/profile'

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl.replace(/\/+$/, '')
const portrait = `${config.app.baseURL}${profile.photo.src}`
const pageUrl = `${siteUrl}/about/`
const ogImageUrl = `${siteUrl}/og-image.png`

const pageTitle = `About ${brand.name}: the name, how we work, and the founder`
const pageDescription = `${brand.fullName} is run by ${profile.name}, a software engineer from Lipa City, Philippines with nine years of production work. You deal with the person doing the work.`

const { personSchema, profilePageSchema, getBreadcrumbSchema } = useJsonLd()

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  author: profile.name,
  robots: 'index, follow, max-image-preview:large',
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogType: 'profile',
  ogUrl: pageUrl,
  ogImage: ogImageUrl,
  ogImageSecureUrl: ogImageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: brand.fullName,
  ogSiteName: brand.fullName,
  ogLocale: 'en_US',
  twitterCard: 'summary_large_image',
  twitterTitle: pageTitle,
  twitterDescription: pageDescription,
  twitterImage: ogImageUrl,
  twitterImageAlt: brand.fullName,
})

useHead({
  link: [{ rel: 'canonical', href: pageUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify([
        personSchema,
        profilePageSchema,
        getBreadcrumbSchema([
          { name: 'Home', url: `${siteUrl}/` },
          { name: 'About', url: pageUrl },
        ]),
      ]),
    },
  ],
})
</script>

<template>
  <main id="main">
    <section class="on-dark relative isolate overflow-hidden">
      <SiteParticles />
      <div class="section-wrap pb-14 pt-13 lg:pb-18 lg:pt-20">
        <div data-quiet class="w-fit">
          <h1>
            <span class="sr-only">About </span>
            <SiteBrandLockup />
            <span class="sr-only">: </span>
            <span class="h2 mt-8 block lg:mt-10">A small practice that plays the long game.</span>
          </h1>
          <p class="lede mt-6 !max-w-[41.25rem]">
            Software, systems, AI and automation under one name. No agency layers and no handoffs: the person you talk to builds your system, tests it, and keeps it running.
          </p>
        </div>
      </div>
    </section>

    <section class="section bg-cloud">
      <div class="section-wrap">
        <div class="mb-9 lg:mb-11.5 lg:text-center">
          <p class="eyebrow">The name</p>
          <h2 class="h2">Caissa, and what it stands for.</h2>
          <p class="mt-4.5 max-w-[38.75rem] text-mute lg:mx-auto">The goddess of chess gave us the word. The letters gave us the job description.</p>
        </div>
        <ul class="grid max-w-[22rem] grid-cols-3 gap-5.5 sm:flex sm:max-w-none sm:flex-wrap lg:justify-center" :aria-label="brand.meaning">
          <li v-for="(l, i) in brand.letters" :key="i" class="text-center">
            <span class="mx-auto grid h-21 w-21 place-items-center rounded-[1.125rem] text-[2.375rem] font-extrabold text-white" :class="i % 2 ? 'bg-accent' : 'bg-ink'" aria-hidden="true">{{ l.letter }}</span>
            <span class="mt-2.75 block text-[0.84375rem] font-semibold text-mute">{{ l.word }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="section-wrap">
        <div class="mb-9 lg:mb-11.5 lg:text-center">
          <p class="eyebrow">How we operate</p>
          <h2 class="h2">Four things we will not trade away.</h2>
        </div>
        <div class="grid gap-4 sm:grid-cols-2 lg:gap-6">
          <article v-for="p in brand.principles" :key="p.title" class="card">
            <span class="icon-tile"><SiteIcon :name="p.icon" /></span>
            <h3 class="h3 mt-5">{{ p.title }}</h3>
            <p class="mt-2.75 text-mute">{{ p.detail }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section bg-cloud">
      <div class="section-wrap">
        <p class="eyebrow">Capabilities</p>
        <h2 class="h2 mb-8 lg:mb-10">What we can take on.</h2>
        <div class="grid gap-8 sm:grid-cols-3 lg:gap-6">
          <div v-for="c in brand.capabilities" :key="c.group">
            <h3 class="col-head">{{ c.group }}</h3>
            <ul>
              <li v-for="item in c.items" :key="item" class="py-1.5 text-mute">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-wrap grid items-start gap-9 lg:grid-cols-[26.25rem_1fr] lg:gap-18">
        <img
          :src="portrait"
          :alt="profile.photo.alt"
          width="840"
          height="940"
          loading="lazy"
          decoding="async"
          class="aspect-[420/470] w-full max-w-[26.25rem] rounded-[1.375rem] bg-cloud object-cover object-[50%_30%]"
        >
        <div>
          <p class="eyebrow">Founder</p>
          <h2 class="h2">{{ profile.name }}</h2>
          <p class="mt-4 text-[1.0625rem] font-medium text-mute">{{ brand.founderTitle }}</p>
          <div class="mt-5 max-w-[62ch] space-y-5 text-[1.0625rem] text-mute">
            <p>
              A software engineer from Lipa City in the Philippines. Nine years of building production websites and apps, including five on one of the most used digital wallets in the country, where reliability isn't optional.
            </p>
            <p>
              Today that experience goes into AI that does real work: assistants that read your data, call your tools, stay inside the limits you set, and hand off to a person when they should.
            </p>
            <p>
              Outside the work: chess, which is where the name came from. Caissa is the goddess of the game, made famous by a 1763 poem and adopted by players ever since as the patron of good moves.
            </p>
          </div>

          <ul class="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-3">
            <li v-for="company in profile.companies" :key="company.id" class="border-t border-line pt-4">
              <p class="font-bold">{{ company.company }}</p>
              <p class="text-sm text-dim">{{ company.roles[0]?.title }}, {{ company.roles[0]?.dates.replace('—', 'to') }}</p>
            </li>
          </ul>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#quote" class="btn btn-ink">Get a free quote</a>
            <a :href="profile.contact.linkedin" target="_blank" rel="noopener noreferrer" class="btn btn-quiet">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>

    <SiteContact
      eyebrow="Contact"
      heading="Start with the problem, not the solution."
      lede="Tell us what is breaking or what is taking too long. We will tell you whether it is worth building something."
    />
  </main>
</template>
