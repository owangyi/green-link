<template>
  <section id="partners" class="py-24 lg:py-32 relative overflow-hidden bg-earth-200/60">
    <div
      class="absolute top-0 left-0 h-0.5 origin-left transition-all duration-700 ease-out"
      :style="{ background: 'linear-gradient(90deg, #00FF9D, transparent)', width: isInView ? '100%' : '0' }"
    />
    <div ref="sectionRef" class="container mx-auto px-6 lg:px-12">
      <div class="text-center mb-20">
        <h2 class="text-3xl md:text-4xl font-bold mb-6 text-earth-800">{{ $t('partners.title') }}</h2>
        <p class="text-lg max-w-2xl mx-auto text-earth-600">{{ $t('partners.subtitle') }}</p>
      </div>

      <div ref="trackWrapRef" class="relative overflow-hidden">
        <div ref="trackRef" class="flex gap-10 items-center" :style="{ transform: `translateX(${offset}px)` }">
          <div
            v-for="(logo, i) in displayLogos"
            :key="`${logo.id}-${i}`"
            :ref="(el) => setLogoRef(el, logo.id, i)"
            class="flex-shrink-0 flex items-center justify-center rounded-xl border-2 border-earth-200 bg-white/90 transition-all duration-300 partner-logo"
            :class="{ 'partner-active': activeIndex === logo.id && activeSlot === i }"
          >
            <img :src="logo.src" :alt="`Partner ${logo.id}`" class="max-h-16 w-auto object-contain p-4" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

const PARTNER_IDS = [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12]
const LOGO_WIDTH = 180
const LOGO_GAP = 40
const ITEM_WIDTH = LOGO_WIDTH + LOGO_GAP

export default {
  name: 'PartnersSection',
  setup() {
    const sectionRef = ref(null)
    const trackRef = ref(null)
    const trackWrapRef = ref(null)
    const isInView = ref(false)
    const offset = ref(0)
    const activeIndex = ref(null)
    const activeSlot = ref(null)
    const logoRefs = new Map()

    const logos = computed(() => PARTNER_IDS.map((id) => ({ id, src: `/images/partner-${id}.png` })))
    const displayLogos = computed(() => [...logos.value, ...logos.value])

    function setLogoRef(el, id, slot) { if (el) logoRefs.set(`${id}-${slot}`, el) }

    useIntersectionObserver(sectionRef, ([{ isIntersecting }]) => { if (isIntersecting) isInView.value = true }, { threshold: 0.1 })

    function updateActiveLogo() {
      if (!trackWrapRef.value || !trackRef.value) return
      const wrapRect = trackWrapRef.value.getBoundingClientRect()
      const centerX = wrapRect.left + wrapRect.width / 2
      const trackLeft = trackRef.value.getBoundingClientRect().left
      const index = Math.round((centerX - trackLeft - LOGO_WIDTH / 2) / ITEM_WIDTH)
      const total = displayLogos.value.length
      if (index >= 0 && index < total) {
        const logo = displayLogos.value[index]
        activeIndex.value = logo.id
        activeSlot.value = index
      }
    }

    let interval = null
    function runCarousel() {
      if (interval) clearInterval(interval)
      interval = setInterval(() => {
        offset.value -= 2
        if (Math.abs(offset.value) >= logos.value.length * ITEM_WIDTH) offset.value = 0
        updateActiveLogo()
      }, 50)
    }

    onMounted(() => { runCarousel(); updateActiveLogo() })
    onUnmounted(() => clearInterval(interval))

    return { sectionRef, trackRef, trackWrapRef, isInView, offset, activeIndex, activeSlot, displayLogos, setLogoRef }
  },
}
</script>

<style scoped>
.partner-logo { width: 180px; height: 100px; }
.partner-logo.partner-active {
  transform: scale(1.12);
  border-color: #00FF9D !important;
  box-shadow: 0 8px 24px rgba(0, 255, 157, 0.2);
}
.partner-logo img { filter: grayscale(20%); transition: filter 0.3s; }
.partner-logo.partner-active img { filter: grayscale(0%); }
</style>
