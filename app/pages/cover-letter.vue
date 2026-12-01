<script setup lang="ts">
import { profile } from '#shared/profile'

const config = useRuntimeConfig()
const portrait = `${config.app.baseURL}${profile.photo.src}`

const today = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}).format(new Date())

usePageSeo({
  title: `Cover Letter: ${profile.name}, Founder of CAISSA`,
  description: `Cover letter from ${profile.name}, AI agentic engineer and founder of CAISSA, with nine years of production engineering behind AI agent, RAG and MCP work.`,
  path: '/cover-letter/',
  about: 'person',
  crumb: 'Cover letter',
})
</script>

<template>
  <main id="main" class="relative">
    <div class="section-wrap section">
      <p class="eyebrow">Cover letter</p>
      <div class="flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 class="display">A note to hiring teams</h1>
          <p class="mt-4 max-w-xl text-mute">
            {{ profile.title }} · {{ profile.location }}
          </p>
        </div>
        <NuxtLink
          to="/"
          class="btn btn-quiet w-fit"
        >
          Back to home
        </NuxtLink>
      </div>

      <article class="mt-12 grid gap-12 lg:grid-cols-12">
        <aside class="lg:col-span-4">
          <div class="relative max-w-[280px]">
            <img
              :src="portrait"
              :alt="profile.photo.alt"
              width="640"
              height="800"
              class="relative aspect-[4/5] w-full rounded-[var(--radius-panel)] object-cover object-[center_18%] grayscale"
            >
          </div>
          <dl class="mt-8 space-y-4 text-sm">
            <div>
              <dt class="text-dim">Date</dt>
              <dd class="mt-1 text-ink">{{ today }}</dd>
            </div>
            <div>
              <dt class="text-dim">From</dt>
              <dd class="mt-1 text-ink">{{ profile.name }}</dd>
            </div>
            <div>
              <dt class="text-dim">Role</dt>
              <dd class="mt-1 text-ink">{{ profile.title }}</dd>
            </div>
          </dl>
        </aside>

        <div class="max-w-2xl lg:col-span-8">
          <p class="h2">{{ profile.coverLetter.greeting }}</p>
          <div class="mt-8 space-y-6 text-base leading-relaxed text-mute sm:text-lg">
            <p v-for="(para, i) in profile.coverLetter.paragraphs" :key="i">
              {{ para }}
            </p>
          </div>
          <p class="h3 mt-10">{{ profile.coverLetter.closing }}</p>
          <p class="mt-3 font-sans text-lg font-semibold tracking-tight">{{ profile.name }}</p>
          <p class="mt-1 text-sm text-dim">
            {{ profile.role }}
          </p>
          <div class="mt-8 flex flex-wrap gap-4">
            <a
              :href="`mailto:${profile.contact.email}`"
              class="link"
            >
              {{ profile.contact.email }}
            </a>
            <a
              :href="profile.contact.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="link"
            >
              LinkedIn
            </a>
            <a
              :href="profile.contact.portfolio"
              target="_blank"
              rel="noopener noreferrer"
              class="link"
            >
              Personal portfolio
            </a>
          </div>
        </div>
      </article>
    </div>
  </main>
</template>
