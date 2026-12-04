<script setup lang="ts">
import { demos } from '#shared/demos'
import { getService } from '#shared/services'

// Compact by design. The live demos used to take two full blocks on the home
// page, which buried the development offer; they now live on the AI service
// page and this section sells them from here.
const ai = getService('ai-solutions')!

const wins = [
  'Answer customer questions from your own content, around the clock',
  'Pull the detail out of invoices, forms and contracts automatically',
  'Let people search your content the way they actually ask for it',
  'Run the repetitive steps between two systems on their own',
]
</script>

<template>
  <section id="ai" class="on-dark section-s">
    <div class="section-wrap grid items-center gap-9 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div>
        <p class="eyebrow">Included as a bonus</p>
        <h2 class="h2">Make it intelligent, too.</h2>
        <p class="lede mt-4.5 !max-w-[31.25rem]">
          Every system we build can be given an AI layer: assistants that answer
          customers in your own words, search that understands plain questions, and
          automation for the routine work. It is a real specialism here, and you can
          add it at the start or once the core system is live.
        </p>
        <NuxtLink to="/services/ai-solutions/" class="btn btn-primary btn-s mt-7">
          See AI solutions and live demos
        </NuxtLink>
      </div>

      <div class="rounded-[1.25rem] bg-navy-2 p-6 ring-1 ring-navy-line lg:p-8">
        <h3 class="col-head">What it can do for you</h3>
        <ul class="space-y-3">
          <li v-for="win in wins" :key="win" class="flex items-start gap-3 text-[0.9375rem] font-medium text-haze">
            <SiteIcon name="spark" :size="17" :weight="2" class="mt-1 shrink-0 text-sky" />
            {{ win }}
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
        <p class="mt-4 text-[0.8125rem] text-haze-dim">{{ ai.items.length }} AI capabilities available across any build.</p>
      </div>
    </div>
  </section>
</template>
