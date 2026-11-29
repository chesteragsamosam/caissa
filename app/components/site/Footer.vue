<script setup lang="ts">
import { profile } from '#shared/profile'
import { demos } from '#shared/demos'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line bg-surface">
    <div class="section-wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <p class="font-display text-2xl font-semibold tracking-tight">{{ profile.name }}</p>
        <p class="mt-2 max-w-sm text-mute">
          AI-powered websites, chat assistants, and automation for businesses. Based in {{ profile.location.split(',').slice(0, 2).join(',') }}, working with clients everywhere.
        </p>
        <NuxtLink to="/#quote" class="btn btn-primary mt-6">Get a quote</NuxtLink>
      </div>

      <div>
        <h2 class="text-sm font-semibold">Live demos</h2>
        <ul class="mt-3 space-y-2">
          <li v-for="demo in demos" :key="demo.slug">
            <NuxtLink :to="{ path: '/', query: { demo: demo.slug }, hash: '#demos' }" class="text-mute transition-colors hover:text-ink">
              {{ demo.title }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="text-sm font-semibold">Contact</h2>
        <ul class="mt-3 space-y-2 text-mute">
          <li><a :href="`mailto:${profile.contact.email}`" class="transition-colors hover:text-ink">{{ profile.contact.email }}</a></li>
          <li><a :href="profile.contact.phoneHref" class="transition-colors hover:text-ink">{{ profile.contact.phone }}</a></li>
          <li>
            <a :href="profile.contact.linkedin" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-ink">LinkedIn</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-line">
      <div class="section-wrap flex flex-col gap-3 py-6 text-sm text-dim sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ profile.name }}. Demo businesses on this site are fictional.</p>
        <p class="flex flex-wrap gap-x-4 gap-y-1">
          <span>Hiring for a full-time role?</span>
          <a :href="profile.resume.file" :download="profile.resume.name" class="hover:text-ink">Resume (PDF)</a>
          <a :href="profile.cv.file" :download="profile.cv.name" class="hover:text-ink">CV (DOCX)</a>
          <NuxtLink to="/cover-letter" class="hover:text-ink">Cover letter</NuxtLink>
        </p>
      </div>
    </div>
  </footer>
</template>
