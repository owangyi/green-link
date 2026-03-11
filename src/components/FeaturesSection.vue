<template>
  <section id="features" class="section-shell py-24 lg:py-32 bg-white">
    <div
      ref="lineRef"
      class="absolute top-0 left-0 h-0.5 origin-left transition-all duration-700 ease-out bg-earth-200"
      :style="{ width: isInView ? '100%' : '0' }"
    />
    <div
      ref="sectionRef"
      class="container mx-auto px-6 lg:px-12 transition-all duration-700 ease-out"
      :class="isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
    >
      <div class="text-center mb-20">
        <h2 class="text-3xl md:text-4xl font-bold mb-6 text-earth-800">{{ $t('features.title') }}</h2>
        <p class="text-lg max-w-2xl mx-auto text-earth-600">
          {{ $t('features.subtitle') }}
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-10">
        <div
          v-for="item in featureItems"
          :key="item.id"
          class="group card-soft p-10 hover:border-primary/50"
        >
          <div class="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-earth-100 group-hover:bg-accent/10 transition-colors">
            <component :is="item.icon" class="w-7 h-7 text-earth-500 group-hover:text-primary transition-colors" />
          </div>
          <h3 class="text-xl font-bold mb-3 text-earth-800">
            {{ $t(item.titleKey) }}
          </h3>
          <p class="leading-relaxed text-earth-600">
            {{ $t(item.descKey) }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'
import { Smartphone, FileText, Megaphone } from 'lucide-vue-next'

export default {
  name: 'FeaturesSection',
  components: { Smartphone, FileText, Megaphone },
  setup() {
    const sectionRef = ref(null)
    const lineRef = ref(null)
    const isInView = ref(false)

    useIntersectionObserver(
      sectionRef,
      ([{ isIntersecting }]) => {
        if (isIntersecting) {
          isInView.value = true
        }
      },
      { threshold: 0.1 }
    )

    const featureItems = [
      {
        id: 1,
        icon: Smartphone,
        titleKey: 'features.items.reliable.title',
        descKey: 'features.items.reliable.desc',
      },
      {
        id: 2,
        icon: FileText,
        titleKey: 'features.items.secure.title',
        descKey: 'features.items.secure.desc',
      },
      {
        id: 3,
        icon: Megaphone,
        titleKey: 'features.items.support.title',
        descKey: 'features.items.support.desc',
      },
    ]

    return {
      sectionRef,
      lineRef,
      isInView,
      featureItems,
    }
  },
}
</script>

<style scoped>
.text-accent {
  color: #00ff9d;
}
</style>

