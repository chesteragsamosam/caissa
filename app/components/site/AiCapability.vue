<script setup lang="ts">
import { demos } from '#shared/demos'

// A deliberately compact section. The live demos used to take two full blocks
// on the home page, which made the practice look like an AI shop; they now live
// on the AI service page and this teaser points at them.
//
// Phrased as situations rather than as a list of AI product names, which is
// already on the AI service page and in the services grid.
const useCases = [
  'Customers asking the same handful of questions, at all hours',
  'Information sitting in documents nobody has time to read',
  'Searching your own content where exact keywords never match',
  'Repetitive admin steps between two systems',
]
</script>

<template>
  <section id="ai" class="on-dark section-s">
    <div class="section-wrap grid items-center gap-9 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div>
        <p class="eyebrow">Additional capability</p>
        <h2 class="h2">AI, where it earns its place.</h2>
        <p class="lede mt-4.5 !max-w-[31.25rem]">
          AI is something we add to software, not a product we sell on its own. When it removes
          real work it is worth doing. When a simpler feature would serve you better, we will
          say so.
        </p>
        <NuxtLink to="/services/ai-solutions/" class="btn btn-primary btn-s mt-7">
          See AI solutions and live demos
        </NuxtLink>
      </div>

      <div class="rounded-[1.25rem] bg-navy-2 p-6 ring-1 ring-navy-line lg:p-8">
        <h3 class="col-head">Where it tends to pay off</h3>
        <ul class="space-y-3">
          <li v-for="use in useCases" :key="use" class="flex items-start gap-3 text-[0.9375rem] font-medium text-haze">
            <SiteIcon name="spark" :size="17" :weight="2" class="mt-1 shrink-0 text-sky" />
            {{ use }}
          </li>
        </ul>

        <h3 class="col-head mt-7">Try a working demonstration</h3>
        <ul class="flex flex-wrap gap-1.75">
          <li v-for="demo in demos" :key="demo.slug">
            <NuxtLink
              :to="{ path: '/services/ai-solutions/', query: { demo: demo.slug }, hash: '#demos' }"
              class="pill !bg-navy-3 !text-haze transition-colors hover:!text-white"
            >
              {{ demo.shortTitle }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
