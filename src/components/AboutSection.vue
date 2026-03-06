<template>
  <section ref="sectionRef" id="about" class="py-24 lg:py-32 relative overflow-hidden bg-earth-200/60">
    <div
      class="absolute top-0 left-0 h-0.5 origin-left transition-all duration-700 ease-out"
      :style="{ background: 'linear-gradient(90deg, #00FF9D, transparent)', width: isInView ? '100%' : '0' }"
    />
    <div class="container mx-auto px-6 lg:px-12">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6 text-earth-800">{{ $t('about.title') }}</h2>
        <div class="w-20 h-0.5 mx-auto mb-10 bg-accent rounded-full" />
        <p class="text-lg leading-relaxed mb-6 text-earth-600">{{ $t('about.para1') }}</p>
        <p class="text-lg leading-relaxed text-earth-600">{{ $t('about.para2') }}</p>
      </div>
    </div>
  </section>
</template>

<script>
import { ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

export default {
  name: 'AboutSection',
  setup() {
    const sectionRef = ref(null)
    const isInView = ref(false)
    useIntersectionObserver(sectionRef, ([{ isIntersecting }]) => { if (isIntersecting) isInView.value = true }, { threshold: 0.1 })
    return { sectionRef, isInView }
  },
}
</script>

<style scoped>
.bg-accent { background-color: #00FF9D; }
</style>
