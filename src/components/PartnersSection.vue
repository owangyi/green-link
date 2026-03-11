<template>
  <section id="partners" class="py-24 lg:py-32 relative overflow-hidden bg-white">
    <div
      class="absolute top-0 left-0 h-0.5 origin-left transition-all duration-700 ease-out"
      :style="{ background: 'linear-gradient(90deg, #00FF9D, transparent)', width: isInView ? '100%' : '0' }"
    />
    <div ref="sectionRef" class="container mx-auto px-6 lg:px-12">
      <div class="text-center mb-20">
        <h2 class="text-3xl md:text-4xl font-bold mb-6 text-earth-800">
          Thousands of Brands Rely on GreenLink to
                Power Potential Markets
        </h2>
      </div>

      <div class="space-y-8">
        <!-- Top row: scrolls to the left -->
        <div class="partners-row overflow-hidden">
          <div class="partners-track partners-track-left flex gap-10 items-center">
            <div
              v-for="(logo, i) in firstRowDisplayLogos"
              :key="`row1-${logo.id}-${i}`"
              class="flex-shrink-0 flex items-center justify-center rounded-xl bg-white/90 transition-all duration-500 partner-logo"
            >
              <img :src="logo.src" :alt="`Partner ${logo.id}`" class="max-h-16 w-auto object-contain p-4" />
            </div>
          </div>
        </div>

        <!-- Bottom row: scrolls to the right -->
        <div class="partners-row overflow-hidden">
          <div class="partners-track partners-track-right flex gap-10 items-center">
            <div
              v-for="(logo, i) in secondRowDisplayLogos"
              :key="`row2-${logo.id}-${i}`"
              class="flex-shrink-0 flex items-center justify-center rounded-xl bg-white/90 transition-all duration-500 partner-logo"
            >
              <img :src="logo.src" :alt="`Partner ${logo.id}`" class="max-h-16 w-auto object-contain p-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, computed } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

const PARTNER_IDS = [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12]
const LOGO_WIDTH = 180
const LOGO_GAP = 40
const ITEM_WIDTH = LOGO_WIDTH + LOGO_GAP

export default {
  name: 'PartnersSection',
  setup() {
    const sectionRef = ref(null)
    const isInView = ref(false)

    const logos = computed(() => PARTNER_IDS.map((id) => ({ id, src: `/images/partner-${id}.png` })))
    const midpoint = computed(() => Math.ceil(logos.value.length / 2))
    const firstRowLogos = computed(() => logos.value.slice(0, midpoint.value))
    const secondRowLogos = computed(() => logos.value.slice(midpoint.value))
    const firstRowDisplayLogos = computed(() => [...firstRowLogos.value, ...firstRowLogos.value])
    const secondRowDisplayLogos = computed(() => [...secondRowLogos.value, ...secondRowLogos.value])

    useIntersectionObserver(sectionRef, ([{ isIntersecting }]) => { if (isIntersecting) isInView.value = true }, { threshold: 0.1 })

    return {
      sectionRef,
      isInView,
      firstRowDisplayLogos,
      secondRowDisplayLogos,
    }
  },
}
</script>

<style scoped>
.partner-logo {
  width: 180px;
  height: 100px;
  opacity: 0.85;
  filter: grayscale(20%);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.partner-logo img {
  transition: transform 0.4s ease;
}

.partners-row {
  position: relative;
}

.partners-row::before,
.partners-row::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  width: 0px;
  pointer-events: none;
  z-index: 10;
  backdrop-filter: blur(4px);
}

.partners-row::before {
  left: 0;
  background: linear-gradient(to right, rgba(241, 245, 249, 1), transparent);
}

.partners-row::after {
  right: 0;
  background: linear-gradient(to left, rgba(241, 245, 249, 1), transparent);
}

.partners-track {
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  animation-duration: 12s;
  animation-fill-mode: both;
}

.partners-track-left {
  animation-name: partners-scroll-left;
}

.partners-track-right {
  animation-name: partners-scroll-right;
}

@keyframes partners-scroll-left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

@keyframes partners-scroll-right {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0);
  }
}
</style>
