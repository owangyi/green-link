<template>
  <div
    v-if="visible"
    class="relative flex flex-wrap items-center justify-center gap-4 px-4 py-3 text-sm bg-earth-800 text-white"
  >
    <p class="text-center md:text-left">
      {{ $t('banner.message') }}
    </p>
    <a
      :href="loginUrl"
      target="_blank"
      rel="noopener"
      class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-accent text-earth-800 hover:bg-primary-dark hover:text-white transition-colors"
    >
      {{ $t('banner.button') }}
    </a>
    <button
      type="button"
      class="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded text-white/70 hover:text-white hover:bg-white/10 transition-colors"
      aria-label="Close banner"
      @click="visible = false"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'Banner',
  setup() {
    const loginUrl = 'http://47.129.60.215/#/login'
    const visible = ref(true)
    return { loginUrl, visible }
  },
}
</script>

<style scoped>
.bg-accent { background-color: #00FF9D; }
</style>
