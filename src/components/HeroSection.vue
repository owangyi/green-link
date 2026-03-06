<template>
  <section
    ref="heroRef"
    id="hero"
    class="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    <!-- Background image -->
    <div
      class="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style="background-image: url('/images/hero-bg.png');"
    />
    <!-- Overlay for text readability -->
    <div class="absolute inset-0 bg-black/50" />

    <div class="container mx-auto px-6 lg:px-12 relative z-10 text-center">
      <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
        {{ $t('hero.title1') }}
        <span class="text-accent">{{ $t('hero.title2') }}</span>
      </h1>
      <p class="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-white/90">
        {{ $t('hero.description') }}
      </p>

      <div class="flex flex-wrap gap-10 mb-12 justify-center">
        <div>
          <div class="text-3xl md:text-4xl font-bold text-accent hero-stat">{{ animatedSuppliers }}+</div>
          <div class="text-sm mt-1 text-white/70">{{ $t('hero.suppliers') }}</div>
        </div>
        <div>
          <div class="text-3xl md:text-4xl font-bold text-accent hero-stat">{{ animatedYears }}+</div>
          <div class="text-sm mt-1 text-white/70">{{ $t('hero.years') }}</div>
        </div>
        <div>
          <div class="text-3xl md:text-4xl font-bold text-accent hero-stat">{{ animatedRate }}%</div>
          <div class="text-sm mt-1 text-white/70">{{ $t('hero.deliveryRate') }}</div>
        </div>
      </div>

      <div class="flex flex-wrap gap-4 justify-center">
        <a
          :href="loginUrl"
          target="_blank"
          rel="noopener"
          class="cta-primary inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-lg transition-all duration-300"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clip-rule="evenodd" /></svg>
          {{ $t('hero.cta') }}
        </a>
        <a
          :href="apiDocsUrl"
          target="_blank"
          rel="noopener"
          class="cta-secondary inline-flex items-center gap-2 px-8 py-4 border-2 font-semibold rounded-lg transition-all duration-300"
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

<style scoped>
.hero-stat { color: #00FF9D; }
.cta-primary { background-color: #00FF9D; color: #1f2937; }
.cta-primary:hover { background-color: #059669; color: white; box-shadow: 0 4px 14px rgba(0, 255, 157, 0.4); }
.cta-secondary { border-color: #00FF9D; color: #00FF9D; background: transparent; }
.cta-secondary:hover { border-color: #00FF9D; background-color: rgba(0, 255, 157, 0.15); color: white; }
.text-accent { color: #00FF9D; }
</style>
