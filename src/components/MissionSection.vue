<template>
  <section
    ref="sectionRef"
    class="py-24 lg:py-32 relative overflow-hidden bg-[#f8fafc]"
  >
    <!-- Ambient glow (matches SolutionSection) -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div
        class="absolute -top-24 left-1/3 w-[700px] h-[400px] rounded-full blur-3xl"
        style="background: radial-gradient(ellipse, rgba(52,211,153,0.06) 0%, transparent 70%)"
      />
      <div
        class="absolute bottom-0 right-1/4 w-[500px] h-[300px] rounded-full blur-3xl"
        style="background: radial-gradient(ellipse, rgba(16,185,129,0.04) 0%, transparent 70%)"
      />
    </div>

    <div class="container mx-auto px-6 lg:px-12 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <!-- Left: mission text -->
        <div class="lg:col-span-7">
          <h2
            class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8"
            :class="{ 'slide-up': true, 'is-visible': isInView }"
          >
            {{ $t('about.mission.title') }}
          </h2>
          <p
            class="text-lg text-gray-600 leading-relaxed mb-6"
            :class="{ 'slide-up': true, 'is-visible': isInView }"
            style="transition-delay: 0.08s"
          >
            {{ $t('about.mission.para1') }}
          </p>
          <p
            class="text-lg text-gray-600 leading-relaxed"
            :class="{ 'slide-up': true, 'is-visible': isInView }"
            style="transition-delay: 0.16s"
          >
            {{ $t('about.mission.para2') }}
          </p>
        </div>

        <!-- Right: stats -->
        <div class="lg:col-span-5 space-y-10 lg:space-y-14">
          <div
            v-for="(stat, idx) in stats"
            :key="stat.value"
            class="slide-up"
            :class="{ 'is-visible': isInView }"
            :style="{ transitionDelay: (0.24 + idx * 0.08) + 's' }"
          >
            <div class="text-3xl md:text-4xl lg:text-5xl font-bold text-emerald-600 tabular-nums mb-2">
              {{ stat.value }}
            </div>
            <div class="text-base text-gray-500">
              {{ stat.desc }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useIntersectionObserver } from '@vueuse/core'

export default {
  name: 'MissionSection',
  setup() {
    const { t } = useI18n()
    const sectionRef = ref(null)
    const isInView = ref(false)

    useIntersectionObserver(
      sectionRef,
      ([{ isIntersecting }]) => {
        if (isIntersecting) isInView.value = true
      },
      { threshold: 0.1 }
    )

    const stats = computed(() => [
      { value: t('about.mission.stat1Value'), desc: t('about.mission.stat1Desc') },
      { value: t('about.mission.stat2Value'), desc: t('about.mission.stat2Desc') },
      { value: t('about.mission.stat3Value'), desc: t('about.mission.stat3Desc') },
    ])

    return { sectionRef, isInView, stats }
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
