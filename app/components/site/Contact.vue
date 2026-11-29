<script setup lang="ts">
import { profile } from '#shared/profile'

defineProps<{ demo?: string, heading?: string }>()
</script>

<template>
  <section id="quote" class="section on-dark relative isolate overflow-hidden">
    <SiteAurora particles :density="0.6" class="-z-10" />
    <div class="section-wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h2 class="h2">{{ heading || 'Tell me about your business' }}</h2>
        <p class="lede mt-4">
          A few lines is enough. I'll reply with what I'd build first, a fixed quote, and a timeline.
        </p>
        <ul class="mt-10 space-y-4">
          <li>
            <p class="text-sm text-white/55">Email</p>
            <a :href="`mailto:${profile.contact.email}`" class="text-lg font-medium text-white hover:text-mango">{{ profile.contact.email }}</a>
          </li>
          <li>
            <p class="text-sm text-white/55">Phone</p>
            <a :href="profile.contact.phoneHref" class="text-lg font-medium text-white hover:text-mango">{{ profile.contact.phone }}</a>
          </li>
          <li>
            <p class="text-sm text-white/55">LinkedIn</p>
            <a :href="profile.contact.linkedin" target="_blank" rel="noopener noreferrer" class="text-lg font-medium text-white hover:text-mango">{{ profile.contact.linkedinLabel }}</a>
          </li>
        </ul>
      </div>

      <SiteInquiryForm :demo="demo" />
    </div>
  </section>
</template>
