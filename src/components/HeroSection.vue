<template>
  <section
    ref="heroRef"
    id="hero"
    class="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    <!-- Background image -->
    <div
      class="absolute inset-0 bg-gradient-to-br from-emerald-400 via-emerald-300 to-teal-400"
    />
    <!-- Overlay for text readability -->
    <div class="absolute inset-0 bg-black/40" />

    <div class="container mx-auto px-6 lg:px-12 relative z-10 text-center">
      <h1
        class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-slate-50"
      >
        {{ $t('hero.titlePrefix') }}
        <span
          class="bg-gradient-to-r from-emerald-400 via-lime-300 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(0,255,157,0.6)] font-extrabold"
        >
          {{ $t('hero.brand') }}
        </span>
        {{ $t('hero.titleSuffix') }}
      </h1>
      <p
        class="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-primary-soft"
      >
        {{ $t('hero.description') }}
      </p>

      <div class="flex flex-wrap gap-10 mb-12 justify-center text-slate-100">
        <div>
          <div class="text-3xl md:text-4xl font-bold text-primary">
            {{ animatedSuppliers }}+
          </div>
          <div
            class="text-sm mt-1 text-primary-soft"
          >
            {{ $t('hero.suppliers') }}
          </div>
        </div>
        <div>
          <div class="text-3xl md:text-4xl font-bold text-primary">
            {{ animatedYears }}+
          </div>
          <div
            class="text-sm mt-1 text-primary-soft"
          >
            {{ $t('hero.years') }}
          </div>
        </div>
        <div>
          <div class="text-3xl md:text-4xl font-bold text-primary">
            {{ animatedRate }}%
          </div>
          <div
            class="text-sm mt-1 text-primary-soft"
          >
            {{ $t('hero.deliveryRate') }}
          </div>
        </div>
      </div>

      <div class="flex flex-wrap gap-4 justify-center">
        <a
          :href="loginUrl"
          target="_blank"
          rel="noopener"
          class="btn-primary"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clip-rule="evenodd" /></svg>
          {{ $t('hero.cta') }}
        </a>
        <a
          :href="apiDocsUrl"
          target="_blank"
          rel="noopener"
          class="btn-secondary"
        >
          {{ $t('nav.apiDocs') }}
        </a>
      </div>
    </div>
  </section>
</template>

<script>
import { useElementVisibility } from '@vueuse/core'
import { ref, watch, onMounted } from 'vue'

const TARGET_SUPPLIERS = 1000
const TARGET_YEARS = 10
const TARGET_RATE = 99.99
const DURATION = 2000

function animateNumber(target, start, duration, callback) {
  const startTime = performance.now()
  function step(currentTime) {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    const current = Math.round(start + (target - start) * eased)
    callback(current)
    if (progress < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export default {
  name: 'HeroSection',
  setup() {
    const loginUrl = 'http://47.129.60.215/#/login'
    const apiDocsUrl = 'http://47.129.60.215/docs/#/OTP'
    const animatedSuppliers = ref(0)
    const animatedYears = ref(0)
    const animatedRate = ref(0)
    const heroRef = ref(null)
    const heroInView = useElementVisibility(heroRef)

    function runAnimation() {
      animateNumber(TARGET_SUPPLIERS, 0, DURATION, (v) => { animatedSuppliers.value = v })
      animateNumber(TARGET_YEARS, 0, DURATION, (v) => { animatedYears.value = v })
      animateNumber(TARGET_RATE * 100, 0, DURATION, (v) => { animatedRate.value = (v / 100).toFixed(2) })
    }
    watch(heroInView, (inView) => { if (inView) runAnimation() }, { immediate: true })
    onMounted(() => { if (window.scrollY < 100) setTimeout(runAnimation, 100) })

    return { loginUrl, apiDocsUrl, animatedSuppliers, animatedYears, animatedRate, heroRef }
  },
}
</script>
