<template>
  <div
    v-if="visible"
    class="banner-pop relative flex flex-wrap items-center justify-center gap-4 px-4 py-3 text-sm"
  >
    <p class="text-center md:text-left text-white/90 font-medium">
      {{ $t('banner.message') }}
    </p>
    <a
      :href="loginUrl"
      target="_blank"
      rel="noopener"
      class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-primary text-ink hover:bg-primary-dark hover:text-white transition-colors"
    >
      {{ $t('banner.button') }}
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </a>
    <button
      type="button"
      class="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded text-white/50 hover:text-white hover:bg-white/10 transition-colors"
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
    const loginUrl = 'https://t.me/Greenlink888'
    const visible = ref(true)
    return { loginUrl, visible }
  },
}
</script>

<style scoped>
div.banner-pop {
  background: linear-gradient(90deg, #064e3b 0%, #065f46 50%, #047857 100%);
}

@keyframes popIn {
  0% {
    opacity: 0;
    transform: translateY(20px) scale(0.9);
  }
  100% {
    opacity: 1;
    transform: translateY(0px) scale(1);
  }
}

.banner-pop {
  opacity: 0;
  animation: popIn 0.65s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  animation-delay: 0.08s;
}
</style>
