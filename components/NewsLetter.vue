<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
const subscribe = ref(true)
const busy = ref(false)
const email = ref('')
const status = ref('')
const error = ref(false)

async function send() {
  if (busy.value) return
  busy.value = true
  error.value = false
  status.value = ''
  const action = subscribe.value ? 'subscribe' : 'unsubscribe'
  try {
    const result = await $fetch<{ status: boolean, message: string }>('/api/newsletter/' + action, {
      method: 'POST', body: { email: email.value.trim() }
    })
    if (result.status) {
      status.value = subscribe.value ? 'Thanks for subscribing.' : 'You’ve been unsubscribed.'
      email.value = ''
    } else {
      error.value = true
      status.value = result.message || 'Please check your address and try again.'
    }
  } catch {
    error.value = true
    status.value = 'Couldn’t update your subscription. Please try again.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="newsletter" @submit.prevent="send">
    <label for="newsletter-email">{{ subscribe ? 'Get my notes on code and AI' : 'Unsubscribe from my newsletter' }}</label>
    <div class="field">
      <input id="newsletter-email" v-model="email" type="email" required autocomplete="email" placeholder="Email address" :disabled="busy">
      <button type="submit" class="icon-button" :aria-label="subscribe ? 'Subscribe' : 'Confirm unsubscribe'" :disabled="busy">
        <span v-if="busy">…</span><ArrowRight v-else :size="20"/>
      </button>
    </div>
    <p role="status" :class="{ error }">{{ status }}</p>
    <button type="button" class="mode" :disabled="busy" @click="subscribe = !subscribe; status = ''">{{ subscribe ? 'Unsubscribe' : 'Back to subscribe' }}</button>
  </form>
</template>

<style scoped>
.field { display: flex; align-items: center; border-bottom: 1px solid var(--line); margin: 12px 0; padding-bottom: 6px; }
.field:focus-within { border-color: var(--accent); }
input { width: 100%; min-width: 0; background: transparent; font-size: 16px; height: 44px; }
.mode, p { color: var(--muted); font-size: 13px; }
.mode { text-decoration: underline; text-underline-offset: 4px; padding-block: 5px; }
.mode:hover { color: var(--ink); }
.error { color: var(--accent); }
</style>
