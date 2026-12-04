<script setup lang="ts">
import { BUSINESS_TYPES, DEMO_INTEREST, FILL_FIELD, HONEYPOT_FIELD, INTERESTS, TIMELINES, TURNSTILE_FIELD } from '#shared/inquiry'
import { profile } from '#shared/profile'
import { apiUrl } from '~/utils/apiUrl'
import { loadTurnstile, type TurnstileApi } from '~/utils/turnstile'

const props = defineProps<{ demo?: string }>()

const config = useRuntimeConfig()
const route = useRoute()
const endpoint = computed(() => apiUrl(String(config.public.chatApiUrl || ''), 'inquiry'))
const siteKey = String(config.public.turnstileSiteKey || '')

const form = reactive({
  name: '',
  email: '',
  business: '',
  businessType: '',
  website: '',
  interest: '',
  timeline: '',
  message: '',
  [HONEYPOT_FIELD]: '',
})

const state = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')
const error = ref('')
const sentTo = ref('')

function preset() {
  const slug = props.demo || (typeof route.query.demo === 'string' ? route.query.demo : '')
  const interest = slug ? DEMO_INTEREST[slug] : undefined
  if (interest) form.interest = interest
}

// Spam protection. Turnstile proves a browser is behind the form; the clock
// lets the server tell a person from a script that fills it instantly.
const challenge = ref<HTMLElement>()
const token = ref('')
let widget: string | undefined
let turnstile: TurnstileApi | undefined
let shownAt = 0

onMounted(async () => {
  preset()
  shownAt = performance.now()
  if (!siteKey || !challenge.value) return
  try {
    turnstile = await loadTurnstile()
    widget = turnstile.render(challenge.value, {
      'sitekey': siteKey,
      'callback': (value) => { token.value = value },
      'expired-callback': () => { token.value = '' },
      'error-callback': () => { token.value = '' },
    })
  }
  catch {
    // Without the script the form cannot pass the server's check; the error
    // below tells the visitor what to do instead of failing silently.
    token.value = ''
  }
})

onBeforeUnmount(() => {
  if (widget) turnstile?.remove(widget)
})

watch(() => route.query.demo, preset)

async function submit() {
  if (state.value === 'sending') return
  error.value = ''

  if (!endpoint.value) {
    state.value = 'error'
    error.value = `The form isn't connected on this build. Email ${profile.contact.email} instead.`
    return
  }

  if (siteKey && !token.value) {
    state.value = 'error'
    error.value = `The security check hasn't finished. Wait a few seconds and try again, or email ${profile.contact.email} instead.`
    return
  }

  state.value = 'sending'
  try {
    const res = await fetch(endpoint.value, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        page: route.fullPath,
        [FILL_FIELD]: Math.round(performance.now() - shownAt),
        [TURNSTILE_FIELD]: token.value,
      }),
    })
    const body = await res.json().catch(() => null) as { ok?: boolean, statusMessage?: string } | null
    if (!res.ok || !body?.ok) throw new Error(body?.statusMessage || 'Your message could not be sent.')
    sentTo.value = form.email
    state.value = 'sent'
  }
  catch (err) {
    state.value = 'error'
    error.value = `${err instanceof Error ? err.message : 'Your message could not be sent.'}`
    // A Turnstile token works once; a retry needs a fresh one.
    if (widget) {
      token.value = ''
      turnstile?.reset(widget)
    }
  }
}
</script>

<template>
  <div class="on-light relative rounded-[1.25rem] bg-surface p-6 sm:p-9">
    <div v-if="state === 'sent'" role="status" class="py-8 text-center">
      <span class="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent-soft text-accent" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M5 11.5l4 4 8-9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </span>
      <h3 class="h3 mt-4 text-2xl">Message sent</h3>
      <p class="mx-auto mt-2 max-w-sm text-mute">Thanks, {{ form.name.split(' ')[0] }}. Chester will read it and reply to {{ sentTo }} with next steps.</p>
    </div>

    <form v-else class="grid gap-5 sm:grid-cols-2" @submit.prevent="submit">
      <div>
        <label for="q-name" class="field-label">Your name</label>
        <input id="q-name" v-model="form.name" class="field" name="name" autocomplete="name" required maxlength="120">
      </div>
      <div>
        <label for="q-email" class="field-label">Email</label>
        <input id="q-email" v-model="form.email" class="field" type="email" name="email" autocomplete="email" required maxlength="200">
      </div>
      <div>
        <label for="q-business" class="field-label">Business name <span class="font-normal text-dim">(optional)</span></label>
        <input id="q-business" v-model="form.business" class="field" name="business" autocomplete="organization" maxlength="160">
      </div>
      <div>
        <label for="q-type" class="field-label">Type of business</label>
        <select id="q-type" v-model="form.businessType" class="field" name="businessType">
          <option value="">Choose one</option>
          <option v-for="t in BUSINESS_TYPES" :key="t" :value="t">{{ t }}</option>
        </select>
      </div>
      <div>
        <label for="q-interest" class="field-label">Interested in</label>
        <select id="q-interest" v-model="form.interest" class="field" name="interest">
          <option value="">Choose one</option>
          <option v-for="t in INTERESTS" :key="t" :value="t">{{ t }}</option>
        </select>
      </div>
      <div>
        <label for="q-timeline" class="field-label">When do you want it?</label>
        <select id="q-timeline" v-model="form.timeline" class="field" name="timeline">
          <option value="">Choose one</option>
          <option v-for="t in TIMELINES" :key="t" :value="t">{{ t }}</option>
        </select>
      </div>
      <div class="sm:col-span-2">
        <label for="q-website" class="field-label">Current website <span class="font-normal text-dim">(optional)</span></label>
        <input id="q-website" v-model="form.website" class="field" name="website" inputmode="url" placeholder="yourbusiness.com" maxlength="300">
      </div>
      <div class="sm:col-span-2">
        <label for="q-message" class="field-label">What should it do for your business?</label>
        <textarea
          id="q-message"
          v-model="form.message"
          class="field min-h-32 resize-y"
          name="message"
          required
          maxlength="3000"
          placeholder="For example: we take bookings by phone and Facebook message and keep double-booking rooms. We need staff and customers to see the same live availability."
        />
      </div>

      <!-- Hidden from people; bots that fill it are ignored. -->
      <div class="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label for="q-fax">Fax</label>
        <input id="q-fax" v-model="form[HONEYPOT_FIELD]" :name="HONEYPOT_FIELD" tabindex="-1" autocomplete="off">
      </div>

      <!-- Cloudflare Turnstile: usually invisible, and only shows a check when it is unsure. -->
      <div v-if="siteKey" ref="challenge" class="sm:col-span-2" />

      <div class="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-dim">No obligation. Your details go straight to Chester.</p>
        <button type="submit" class="btn btn-primary w-full shrink-0 sm:w-auto" :disabled="state === 'sending'">
          {{ state === 'sending' ? 'Sending…' : 'Send my request' }}
        </button>
      </div>

      <p v-if="state === 'error'" role="alert" class="rounded-lg bg-danger/8 px-4 py-3 text-sm text-danger sm:col-span-2">
        {{ error }}
      </p>
    </form>
  </div>
</template>
