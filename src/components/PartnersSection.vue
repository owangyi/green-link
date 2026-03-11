<template>
  <section id="partners" class="py-24 lg:py-32 relative overflow-hidden bg-white">
    <div ref="sectionRef" class="container mx-auto px-6 lg:px-12">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-4xl mx-auto break-words">
          Thousands of Brands Rely on <span class="text-emerald-500">GreenLink</span> to Power Potential Markets
        </h2>
      </div>

      <div class="marquee-wrapper max-w-6xl mx-auto">
        <!-- Row 1: scrolls left -->
        <div class="partners-row overflow-hidden">
          <div class="partners-track partners-track-left flex items-center gap-12">
            <div
              v-for="(logo, i) in firstRowDisplayLogos"
              :key="`row1-${logo.id}-${i}`"
              class="partner-logo flex-shrink-0 flex items-center justify-center"
            >
              <img :src="logo.src" :alt="`Partner ${logo.id}`" class="partner-img" />
            </div>
          </div>
        </div>

        <!-- Row 2: scrolls right -->
        <div class="partners-row overflow-hidden">
          <div class="partners-track partners-track-right flex items-center gap-12">
            <div
              v-for="(logo, i) in secondRowDisplayLogos"
              :key="`row2-${logo.id}-${i}`"
              class="partner-logo flex-shrink-0 flex items-center justify-center"
            >
              <img :src="logo.src" :alt="`Partner ${logo.id}`" class="partner-img" />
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
.marquee-wrapper {
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 8%,
    black 92%,
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 8%,
    black 92%,
    transparent 100%
  );
  mask-size: 100% 100%;
  -webkit-mask-size: 100% 100%;
  mask-repeat: no-repeat;
  -webkit-mask-repeat: no-repeat;
}

.partners-row {
  position: relative;
}

.partners-row + .partners-row {
  margin-top: 2rem;
}

.partner-logo {
  opacity: 1;
  filter: grayscale(0);
}

.partner-img {
  max-height: 2.5rem; /* h-10 */
  width: auto;
  object-fit: contain;
  padding: 0.5rem;
}

@media (min-width: 768px) {
  .partner-img {
    max-height: 3rem; /* h-12 on larger screens */
  }
}

.partners-track {
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  animation-duration: 12s;
  animation-fill-mode: both;
}

.partners-track-left {
  animation-name: marquee-left;
}

.partners-track-right {
  animation-name: marquee-right;
}

@keyframes marquee-left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

@keyframes marquee-right {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0);
  }
}
</style>
