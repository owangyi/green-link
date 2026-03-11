<template>
  <section
    ref="sectionRef"
    class="py-24 lg:py-32 relative overflow-hidden bg-white"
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
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <!-- Left: heading + description -->
        <div class="lg:col-span-5">
          <h2
            class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight"
            :class="{ 'slide-up': true, 'is-visible': isInView }"
          >
            {{ $t('about.connect.title') }}
          </h2>
          <p
            class="text-lg text-gray-600 leading-relaxed"
            :class="{ 'slide-up': true, 'is-visible': isInView }"
            style="transition-delay: 0.1s"
          >
            {{ $t('about.connect.description') }}
          </p>
        </div>

        <!-- Right: image collage (3 stacked vertical images) -->
        <div class="lg:col-span-7 flex justify-end">
          <div
            class="relative w-full max-w-md"
            :class="{ 'slide-up': true, 'is-visible': isInView }"
            style="transition-delay: 0.2s"
          >
            <div class="flex gap-4 overflow-visible">
              <div class="flex flex-col gap-4 shrink-0">
                <img
                  :src="images[0]"
                  alt="Team collaboration"
                  class="w-48 md:w-56 h-64 md:h-72 object-cover rounded-xl shadow-2xl"
                />
                <img
                  :src="images[1]"
                  alt="Office workspace"
                  class="w-48 md:w-56 h-48 md:h-56 object-cover rounded-xl shadow-2xl -ml-8"
                />
              </div>
              <div class="flex flex-col gap-4 shrink-0 mt-8">
                <img
                  :src="images[2]"
                  alt="Team meeting"
                  class="w-48 md:w-56 h-56 md:h-64 object-cover rounded-xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

const IMAGES = [
  'https://picsum.photos/seed/connect1/400/500',
  'https://picsum.photos/seed/connect2/400/350',
  'https://picsum.photos/seed/connect3/400/450',
]

export default {
  name: 'ConnectSection',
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

    return { sectionRef, isInView, images: IMAGES }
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
