<script setup lang="ts">
import { brand } from '#shared/brand'
import { profile } from '#shared/profile'

const year = new Date().getFullYear()

const company = [
  { to: '/about', label: 'About' },
  { to: '/#process', label: 'Process' },
  { to: '/#work', label: 'Work' },
  { to: '/#faq', label: 'FAQ' },
]
</script>

<template>
  <footer class="on-dark">
    <div class="section-wrap pb-24 lg:pb-14">
      <div class="grid gap-10 border-t border-navy-line pb-12 pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:pt-14">
        <div>
          <NuxtLink to="/" class="inline-flex" :aria-label="`${brand.fullName}, home`"><SiteLogo reversed descriptor :size="42" /></NuxtLink>
          <p class="mt-5 max-w-[18.75rem] text-[0.90625rem] text-haze">{{ brand.meaning }}. {{ brand.origin }}</p>
        </div>

        <div>
          <h2 class="col-head">Services</h2>
          <ul>
            <li v-for="s in profile.services" :key="s.title"><NuxtLink to="/#services" class="foot-link">{{ s.title }}</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h2 class="col-head">Company</h2>
          <ul>
            <li v-for="c in company" :key="c.to"><NuxtLink :to="c.to" class="foot-link">{{ c.label }}</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h2 class="col-head">Contact</h2>
          <ul>
            <li><a :href="`mailto:${profile.contact.email}`" class="foot-link break-all">{{ profile.contact.email }}</a></li>
            <li><a :href="profile.contact.phoneHref" class="foot-link">{{ profile.contact.phone }}</a></li>
            <li><a :href="profile.contact.linkedin" target="_blank" rel="noopener noreferrer" class="foot-link">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <div class="flex flex-col gap-3 border-t border-navy-line pt-7 text-[0.84375rem] text-haze-dim lg:pr-48">
        <p>© {{ year }} {{ brand.fullName }}. Demo businesses on this site are fictional.</p>
        <p class="flex flex-wrap gap-x-4 gap-y-1">
          <span>Hiring Chester for a full-time role?</span>
          <a :href="profile.resume.file" :download="profile.resume.name" class="transition-colors hover:text-white">Resume (PDF)</a>
          <a :href="profile.cv.file" :download="profile.cv.name" class="transition-colors hover:text-white">CV (DOCX)</a>
          <NuxtLink to="/cover-letter" class="transition-colors hover:text-white">Cover letter</NuxtLink>
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.foot-link {
  display: block;
  padding: 0.3125rem 0;
  font-size: 0.9375rem;
  color: var(--color-haze);
  transition: color 150ms;
}

.foot-link:hover {
  color: #fff;
}
</style>
