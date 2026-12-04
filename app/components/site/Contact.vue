<script setup lang="ts">
import { profile } from '#shared/profile'

withDefaults(defineProps<{ demo?: string, eyebrow?: string, heading?: string, lede?: string }>(), {
  demo: undefined,
  eyebrow: 'Start a project',
  heading: 'Have an idea? Let\'s build it.',
  lede: 'Tell us what you want to build, or which part of the business is eating the most time. A few lines is enough. We reply with what to build first, what it costs and how long it takes.',
})
</script>

<template>
  <section id="quote" class="on-dark section">
    <div class="section-wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <p class="eyebrow">{{ eyebrow }}</p>
        <h2 class="h2">{{ heading }}</h2>
        <p class="lede mt-5 !max-w-[27.5rem]">{{ lede }}</p>
        <ul class="mt-8.5 border-t border-navy-line pt-2.5 font-medium">
          <li>
            <SiteEmail class="flex items-center gap-3.25 break-all py-3 transition-colors hover:text-sky">
              <SiteIcon name="mail" :size="20" :weight="2" class="text-sky" />{{ profile.contact.email }}
              <template #fallback>
                <SiteIcon name="mail" :size="20" :weight="2" class="text-sky" />Email me through the form
              </template>
            </SiteEmail>
          </li>
          <li>
            <a :href="profile.contact.phoneHref" class="flex items-center gap-3.25 py-3 transition-colors hover:text-sky">
              <SiteIcon name="phone" :size="20" :weight="2" class="text-sky" />{{ profile.contact.phone }}
            </a>
          </li>
          <li class="flex items-center gap-3.25 py-3">
            <SiteIcon name="pin" :size="20" :weight="2" class="text-sky" />{{ profile.location }}
          </li>
        </ul>
      </div>

      <SiteInquiryForm :demo="demo" />
    </div>
  </section>
</template>
