<template>
  <section
    ref="heroRef"
    id="hero"
    class="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    <!-- Gradient background -->
    <div class="absolute inset-0 hero-gradient" />

    <!-- Decorative dot grid -->
    <div class="absolute inset-0 pointer-events-none dot-grid" />

    <!-- Glow orb: top-right -->
    <div class="absolute pointer-events-none -top-24 -right-24 w-[650px] h-[650px] rounded-full glow-orb-tr" />
    <!-- Glow orb: bottom-left -->
    <div class="absolute pointer-events-none -bottom-32 -left-20 w-[500px] h-[500px] rounded-full glow-orb-bl" />

    <!-- Bottom fade-to-white transition -->
    <div class="absolute bottom-0 left-0 right-0 h-40 pointer-events-none" style="background: linear-gradient(to bottom, transparent, #ffffff)" />

    <!-- Content -->
    <div class="container mx-auto px-6 lg:px-12 relative z-10 text-center py-20">

      <!-- Main title -->
      <h1
        class="pop-in text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6 max-w-4xl mx-auto text-emerald-950"
        style="animation-delay: 0.12s"
      >
        {{ $t('hero.titlePrefix') }}
        <br />
        <span class="brand-gradient-text">
          {{ $t('hero.brand') }}
        </span>
        <br class="hidden sm:block" />
        {{ $t('hero.titleSuffix') }}
      </h1>

      <!-- Subtitle -->
      <p
        class="pop-in text-lg md:text-xl text-emerald-700 max-w-2xl mx-auto mb-14 leading-relaxed"
        style="animation-delay: 0.26s"
      >
        {{ $t('hero.description') }}
      </p>

      <!-- Stats -->
      <div
        class="pop-in flex flex-wrap items-center justify-center gap-0 mb-14"
        style="animation-delay: 0.40s"
      >
        <div class="stat-item">
          <div class="text-4xl md:text-5xl font-extrabold text-emerald-600 tabular-nums">
            {{ animatedSuppliers }}<span class="text-3xl">+</span>
          </div>
          <div class="text-sm mt-1.5 text-emerald-500 font-medium tracking-wide uppercase">
            {{ $t('hero.suppliers') }}
          </div>
        </div>

        <div class="stat-divider" />

        <div class="stat-item">
          <div class="text-4xl md:text-5xl font-extrabold text-emerald-600 tabular-nums">
            {{ animatedYears }}<span class="text-3xl">+</span>
          </div>
          <div class="text-sm mt-1.5 text-emerald-500 font-medium tracking-wide uppercase">
            {{ $t('hero.years') }}
          </div>
        </div>

        <div class="stat-divider" />

        <div class="stat-item">
          <div class="text-4xl md:text-5xl font-extrabold text-emerald-600 tabular-nums">
            {{ animatedRate }}<span class="text-3xl">%</span>
          </div>
          <div class="text-sm mt-1.5 text-emerald-500 font-medium tracking-wide uppercase">
            {{ $t('hero.deliveryRate') }}
          </div>
        </div>
      </div>

      <!-- Buttons -->
      <div
        class="pop-in flex flex-wrap gap-4 justify-center"
        style="animation-delay: 0.54s"
      >
        <a
          :href="loginUrl"
          target="_blank"
          rel="noopener"
          class="hero-btn-primary"
        >
          <svg class="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clip-rule="evenodd" />
          </svg>
          {{ $t('hero.cta') }}
        </a>
        <a
          :href="apiDocsUrl"
          target="_blank"
          rel="noopener"
          class="hero-btn-secondary"
        >
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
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
/* ── Gradient background ── */
.hero-gradient {
  background: linear-gradient(160deg, #ffffff 0%, #f0fdf4 45%, #ecfdf5 100%);
}

/* ── Dot grid overlay ── */
.dot-grid {
  background-image: radial-gradient(circle, #6ee7b755 1px, transparent 1px);
  background-size: 30px 30px;
}

/* ── Decorative glow orbs ── */
.glow-orb-tr {
  background: radial-gradient(circle at 60% 30%, rgba(52, 211, 153, 0.22) 0%, transparent 70%);
}
.glow-orb-bl {
  background: radial-gradient(circle at 40% 70%, rgba(20, 184, 166, 0.18) 0%, transparent 70%);
}

/* ── GreenLink brand gradient text (flowing gradient) ── */
@keyframes gradient-flow {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 100% 50%;
  }
}

.brand-gradient-text {
  display: inline-block;
  background: linear-gradient(
    90deg,
    #86efac 0%,
    #fef08a 50%,
    #86efac 100%
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  animation: gradient-flow 5s ease-in-out infinite alternate;
}

/* ── Stats layout ── */
.stat-item {
  padding: 0 2.5rem;
  text-align: center;
}
.stat-divider {
  width: 1px;
  height: 3rem;
  background: linear-gradient(to bottom, transparent, #6ee7b7, transparent);
  flex-shrink: 0;
}

/* ── Buttons ── */
.hero-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 2rem;
  border-radius: 0.875rem;
  font-size: 1rem;
  font-weight: 600;
  background: linear-gradient(135deg, #10b981, #059669);
  color: #ffffff;
  box-shadow: 0 4px 20px rgba(16, 185, 129, 0.35);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  text-decoration: none;
}
.hero-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(16, 185, 129, 0.45);
}
.hero-btn-primary:active {
  transform: translateY(0);
}

.hero-btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 2rem;
  border-radius: 0.875rem;
  font-size: 1rem;
  font-weight: 600;
  border: 2px solid #6ee7b7;
  color: #065f46;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
  text-decoration: none;
}
.hero-btn-secondary:hover {
  transform: translateY(-2px);
  background: rgba(240, 253, 244, 0.9);
  border-color: #34d399;
}
.hero-btn-secondary:active {
  transform: translateY(0);
}

/* ── Staggered pop-in entrance animation ── */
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

.pop-in {
  opacity: 0;
  animation: popIn 0.65s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
</style>
