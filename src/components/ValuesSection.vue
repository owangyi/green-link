<template>
  <section class="relative overflow-hidden">
    <!-- Top: hero image with rounded corners -->
    <div class="relative w-full aspect-[21/9] md:aspect-[3/1] overflow-hidden rounded-b-3xl">
      <img
        :src="heroImage"
        alt="Team together"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gray-900/10" />
    </div>

    <!-- Bottom: values section -->
    <div
      ref="sectionRef"
      class="py-24 lg:py-32 relative overflow-hidden bg-white"
    >
      <div class="container mx-auto px-6 lg:px-12">
        <div class="mb-14">
          <h2
            class="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
            :class="{ 'slide-up': true, 'is-visible': isInView }"
          >
            {{ $t('about.values.title') }}
          </h2>
          <p
            class="text-lg text-gray-600 max-w-2xl leading-relaxed"
            :class="{ 'slide-up': true, 'is-visible': isInView }"
            style="transition-delay: 0.08s"
          >
            {{ $t('about.values.intro') }}
          </p>
        </div>

        <!-- Three columns -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div
            v-for="(value, idx) in values"
            :key="value.titleKey"
            class="slide-up"
            :class="{ 'is-visible': isInView }"
            :style="{ transitionDelay: (0.16 + idx * 0.1) + 's' }"
          >
            <h3 class="text-xl font-bold text-gray-900 mb-4">
              {{ $t(value.titleKey) }}
            </h3>
            <p class="text-gray-500 leading-relaxed">
              {{ $t(value.descKey) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

const HERO_IMAGE = 'https://picsum.photos/seed/values-hero/1200/400'
const VALUES = [
  { titleKey: 'about.values.worldClass.title', descKey: 'about.values.worldClass.desc' },
  { titleKey: 'about.values.share.title', descKey: 'about.values.share.desc' },
  { titleKey: 'about.values.learning.title', descKey: 'about.values.learning.desc' },
]

export default {
  name: 'ValuesSection',
  setup() {
    const sectionRef = ref(null)
    const isInView = ref(false)

    useIntersectionObserver(
      sectionRef,
      ([{ isIntersecting }]) => {
        if (isIntersecting) isInView.value = true
      },
      { threshold: 0.1 }
    )

    return { sectionRef, isInView, heroImage: HERO_IMAGE, values: VALUES }
  },
}
</script>

<style scoped>
.slide-up {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s ease-out, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.slide-up.is-visible {
  opacity: 1;
  transform: translateY(0);
}
</style>
