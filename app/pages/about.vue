<script setup lang="ts">
import { brand } from '#shared/brand'
import { profile } from '#shared/profile'
import { services } from '#shared/services'

const config = useRuntimeConfig()
const portrait = `${config.app.baseURL}${profile.photo.src}`

usePageSeo({
  title: 'About | Software Development Company in Lipa City, Philippines',
  description: `${brand.name} is a software development and IT solutions practice in Lipa City, Batangas, founded by ${profile.name}. See how we work, what we can build and where the engineering experience comes from.`,
  path: '/about/',
  image: 'og/about.png',
  pageType: 'AboutPage',
  crumb: 'About',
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
            <span class="h2 mt-8 block lg:mt-10">A software practice from Lipa City, Philippines.</span>
          </h1>
          <p class="lede mt-6 !max-w-[43.75rem]">
            We are a technology partner for businesses turning ideas and day-to-day operational
            problems into software. You talk to the engineer who designs, builds, tests and
            supports your system, and who is still there a year later.
          </p>
        </div>
      </div>
    </section>

    <section class="section bg-cloud">
      <div class="section-wrap">
        <div v-reveal class="mb-8 lg:mb-10 lg:text-center">
          <p class="eyebrow">The name</p>
          <h2 class="h2">What CAISSA stands for.</h2>
          <p class="mt-4.5 max-w-[41rem] text-mute lg:mx-auto">
            Caissa is the goddess of chess, so the name was already about thinking ahead.
            The letters say what we actually build, in the order we build it.
          </p>
        </div>

        <p v-reveal class="name-phrase mb-9 justify-start lg:mb-12 lg:justify-center">
          <span class="sr-only">{{ brand.meaning }}</span>
          <span v-for="l in brand.letters" :key="l.word" aria-hidden="true"><b>{{ l.letter }}</b>{{ l.word.slice(1) }}</span>
        </p>

        <ul v-reveal.stagger class="grid gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          <li v-for="l in brand.letters" :key="l.word" class="name-card flex items-center gap-4 text-left sm:block sm:text-center">
            <span class="name-tile shrink-0 sm:mx-auto" aria-hidden="true">{{ l.letter }}</span>
            <div>
              <p class="font-display text-[1.0625rem] font-bold sm:mt-3.5">{{ l.word.replace(' &amp;', '') }}</p>
              <p class="mt-1 text-[0.84375rem] leading-snug text-mute sm:mt-1.5">{{ l.note }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="section-wrap">
        <div v-reveal class="mb-9 lg:mb-11.5 lg:text-center">
          <p class="eyebrow">How we work</p>
          <h2 class="h2">What you can expect.</h2>
        </div>
        <div v-reveal.stagger class="grid gap-4 md:grid-cols-3 lg:gap-6">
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
        <div v-reveal>
          <p class="eyebrow">Capabilities</p>
          <h2 class="h2 mb-8 lg:mb-10">What we can take on.</h2>
        </div>
        <div v-reveal.stagger class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div v-for="service in services" :key="service.slug">
            <h3 class="col-head">
              <NuxtLink :to="`/services/${service.slug}/`" class="transition-colors hover:text-accent">
                {{ service.navLabel }}
              </NuxtLink>
            </h3>
            <ul>
              <li v-for="item in service.items" :key="item" class="py-1.5 text-mute">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div v-reveal.stagger="120" class="section-wrap grid items-start gap-9 lg:grid-cols-[26.25rem_1fr] lg:gap-18">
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
              Chester has spent nine years building production web applications, including five on one of the most used digital wallets in the Philippines, plus full-stack and real-time data work before that.
            </p>
            <p>
              That background sets the standard for client work: software that is maintainable, documented and still understandable when someone else picks it up. AI features are part of the toolkit, used where they remove real work rather than as the headline. Outside work, Chester plays chess.
            </p>
          </div>

          <ul class="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-3">
            <li v-for="company in profile.companies" :key="company.id" class="border-t border-line pt-4">
              <p class="font-bold">{{ company.company }}</p>
              <p class="text-sm text-dim">{{ company.roles[0]?.title }}, {{ company.roles[0]?.dates.replace('—', 'to') }}</p>
            </li>
          </ul>

          <div class="mt-8 flex flex-wrap gap-3">
            <a :href="profile.contact.linkedin" target="_blank" rel="noopener noreferrer" class="btn btn-quiet">LinkedIn</a>
            <a :href="profile.contact.portfolio" target="_blank" rel="noopener noreferrer" class="btn btn-quiet">Personal portfolio</a>
          </div>
        </div>
      </div>
    </section>

    <SiteContact />
  </main>
</template>
