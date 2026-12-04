<script setup lang="ts">
import { profile } from '#shared/profile'

/**
 * The address as a mailto link, built in the browser. Address harvesters read
 * the prerendered HTML and do not run the page, so the static version points
 * to the quote form instead and the real address only appears once the page
 * has loaded. Classes passed in land on whichever link is showing.
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <ClientOnly>
    <a v-bind="$attrs" :href="`mailto:${profile.contact.email}`">
      <slot>{{ profile.contact.email }}</slot>
    </a>
    <template #fallback>
      <NuxtLink v-bind="$attrs" to="/#quote">
        <slot name="fallback">Email via the form</slot>
      </NuxtLink>
    </template>
  </ClientOnly>
</template>
