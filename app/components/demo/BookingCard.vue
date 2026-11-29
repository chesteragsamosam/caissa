<script setup lang="ts">
import type { Booking } from '~/utils/demoBlocks'

defineProps<{ booking: Booking, brand: string }>()
</script>

<template>
  <div class="dc-card p-4 text-sm" role="group" aria-label="Reservation confirmed">
    <p class="flex items-center gap-2 font-semibold" style="color: var(--brand)">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
      Reservation confirmed
    </p>
    <dl class="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
      <div><dt class="text-dim">Name</dt><dd class="font-medium">{{ booking.name }}</dd></div>
      <div><dt class="text-dim">Guests</dt><dd class="font-medium">{{ booking.partySize }}</dd></div>
      <div><dt class="text-dim">Date</dt><dd class="font-medium">{{ booking.date }}</dd></div>
      <div><dt class="text-dim">Time</dt><dd class="font-medium">{{ booking.time }}</dd></div>
      <div v-if="booking.notes" class="col-span-2"><dt class="text-dim">Notes</dt><dd class="font-medium">{{ booking.notes }}</dd></div>
    </dl>
    <p class="mt-3 border-t border-line pt-3 text-xs text-dim">
      In a live setup this lands in {{ brand }}'s booking sheet and the staff get a notification.
    </p>
  </div>
</template>
