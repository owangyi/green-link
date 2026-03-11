<template>
  <section class="relative py-24 md:py-32 overflow-hidden" :class="bgClass">
    <div class="flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
      <!-- 5 SVG stars -->
      <div class="flex items-center gap-1 mb-8 text-emerald-500">
        <svg
          v-for="i in 5"
          :key="i"
          class="w-8 h-8 shrink-0"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z"
          />
        </svg>
      </div>

      <!-- Hero Quote + Author block wrapped in transition -->
      <transition name="fade" mode="out-in">
        <div :key="currentIndex" class="flex flex-col items-center">
          <blockquote class="text-3xl md:text-4xl font-medium text-gray-900 leading-relaxed md:leading-10">
            "{{ currentTestimonial.quote }}"
          </blockquote>

          <div class="mt-8 flex flex-col items-center">
            <img
              :src="currentTestimonial.avatar"
              :alt="currentTestimonial.name"
              class="w-14 h-14 rounded-full object-cover ring-2 ring-white/80 shadow-md"
            />
            <div class="mt-4">
              <p class="text-gray-900 font-semibold">{{ currentTestimonial.name }}</p>
              <p class="text-gray-500 text-sm mt-0.5">{{ currentTestimonial.role }}</p>
            </div>
          </div>
        </div>
      </transition>

      <!-- Dots indicator -->
      <div class="flex items-center justify-center gap-2 mt-12">
        <button
          v-for="(_, index) in testimonials"
          :key="index"
          type="button"
          class="w-2.5 h-2.5 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          :class="index === currentIndex ? 'bg-emerald-500' : 'bg-gray-300 hover:bg-gray-400'"
          :aria-label="`View testimonial ${index + 1}`"
          @click="goToIndex(index)"
        />
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'TestimonialsSection',

  data() {
    return {
      bgClass: 'bg-emerald-50/30',
      currentIndex: 0,
      timer: null,
      testimonials: [
        {
          quote:
            'GreenLink transformed our SMS delivery. We went from 94% to 99.99% delivery rate in the first month. The API is clean, documentation is excellent.',
          name: 'Sarah Chen',
          role: 'CTO, TechFlow Inc.',
          avatar: 'https://i.pravatar.cc/150?img=1',
        },
        {
          quote:
            'Finally, a messaging platform that scales with us. Their support team understood our enterprise needs from day one. Highly recommended for serious workloads.',
          name: 'Marcus Johnson',
          role: 'VP Engineering, ScaleUp',
          avatar: 'https://i.pravatar.cc/150?img=12',
        },
        {
          quote:
            'We evaluated five providers. GreenLink won on reliability, security, and developer experience. Zero regrets—our OTP flow has never been smoother.',
          name: 'Elena Rodriguez',
          role: 'Lead Developer, FinServe',
          avatar: 'https://i.pravatar.cc/150?img=5',
        },
      ],
    }
  },

  computed: {
    currentTestimonial() {
      return this.testimonials[this.currentIndex]
    },
  },

  mounted() {
    this.startTimer()
  },

  beforeUnmount() {
    this.clearTimer()
  },

  methods: {
    startTimer() {
      this.clearTimer()
      this.timer = setInterval(() => {
        this.currentIndex = (this.currentIndex + 1) % this.testimonials.length
      }, 5000)
    },

    clearTimer() {
      if (this.timer) {
        clearInterval(this.timer)
        this.timer = null
      }
    },

    goToIndex(index) {
      this.currentIndex = index
      this.startTimer()
    },
  },
}
</script>

<style scoped>
/* ── Crossfade transition ── */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
