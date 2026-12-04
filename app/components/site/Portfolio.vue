<script setup lang="ts">
import { portfolioNote, projects } from '#shared/portfolio'
import { techLogo } from '#shared/tech'

const props = withDefaults(defineProps<{ limit?: number, showLink?: boolean, showNote?: boolean, maxFeatures?: number }>(), {
  limit: 0,
  showLink: false,
  showNote: true,
  maxFeatures: 3,
})

const shown = computed(() => (props.limit > 0 ? projects.slice(0, props.limit) : projects))
</script>

<template>
  <section id="portfolio" class="section">
    <div class="section-wrap">
      <div class="mb-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-11">
        <div>
          <p class="eyebrow">Portfolio</p>
          <h2 class="h2">Working software you can try right now.</h2>
          <p v-if="showNote" class="mt-4.5 max-w-[41.25rem] text-mute">{{ portfolioNote }}</p>
        </div>
        <NuxtLink v-if="showLink" to="/portfolio/" class="btn btn-ink btn-s shrink-0">Full portfolio</NuxtLink>
      </div>

      <div class="grid gap-4 md:grid-cols-2 lg:gap-6">
        <article
          v-for="(project, i) in shown"
          :key="project.slug"
          class="project-card relative flex flex-col overflow-hidden rounded-[1.0625rem] border border-line bg-surface transition-shadow lg:rounded-[1.25rem]"
        >
          <SiteBoardThumb :pattern="i" class="h-36 lg:h-42" />
          <div class="flex flex-1 flex-col px-6 pb-6.5 pt-5.5 lg:px-7 lg:pb-7 lg:pt-6.5">
            <div class="mb-3.5 flex flex-wrap items-center gap-2">
              <span
                class="pill"
                :class="project.kind === 'in-house' ? '!bg-accent/12 !text-accent' : '!bg-ink !text-white'"
              >{{ project.kindLabel }}</span>
              <span class="text-[0.8125rem] text-dim">{{ project.context }}</span>
            </div>

            <h3 class="h3">
              <NuxtLink :to="project.href" class="after:absolute after:inset-0 after:content-['']">{{ project.name }}</NuxtLink>
            </h3>

            <dl class="mt-3.5 space-y-2.5 text-[0.9375rem]">
              <div>
                <dt class="font-semibold text-ink">The problem</dt>
                <dd class="text-mute">{{ project.problem }}</dd>
              </div>
              <div>
                <dt class="font-semibold text-ink">What was built</dt>
                <dd class="text-mute">{{ project.solution }}</dd>
              </div>
            </dl>

            <ul class="mt-4 space-y-1.5" :aria-label="`${project.name} key features`">
              <li
                v-for="feature in project.features.slice(0, maxFeatures)"
                :key="feature"
                class="flex items-start gap-2.25 text-[0.875rem] text-mute"
              >
                <svg class="mt-1.5 shrink-0 text-accent" width="15" height="15" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M4 9.5l3.2 3.2L14 5.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                {{ feature }}
              </li>
            </ul>

            <ul class="mt-auto flex flex-wrap gap-x-4 gap-y-2.5 pt-5.5" :aria-label="`${project.name} technologies`">
              <li v-for="tech in project.tech" :key="tech" class="flex items-center gap-1.75">
                <SiteTechLogo :name="techLogo(tech) ?? ''" :size="17" />
                <span class="text-[0.8125rem] font-semibold text-dim">{{ tech }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.project-card:hover {
  box-shadow: 0 10px 28px rgb(11 31 68 / 12%);
}
</style>
