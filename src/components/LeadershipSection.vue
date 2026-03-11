<template>
  <section
    ref="sectionRef"
    class="py-24 lg:py-32 relative overflow-hidden bg-emerald-50/30"
  >
    <div class="container mx-auto px-6 lg:px-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <!-- Left: heading + description -->
        <div class="lg:col-span-5">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {{ $t('about.leadership.title') }}
          </h2>
          <p class="text-lg text-gray-600 leading-relaxed">
            {{ $t('about.leadership.description') }}
          </p>
        </div>

        <!-- Right: team grid (2 cols × 3 rows) -->
        <div class="lg:col-span-7">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
            <div
              v-for="(member, idx) in members"
              :key="member.name"
              class="flex items-center gap-5"
              :class="{ 'card-entrance': true, 'is-visible': isInView }"
              :style="{ transitionDelay: (idx * 80) + 'ms' }"
            >
              <img
                :src="member.image"
                :alt="member.name"
                class="w-16 h-16 rounded-full object-cover shrink-0 ring-2 ring-emerald-200"
              />
              <div class="min-w-0">
                <h3 class="text-lg font-bold text-gray-900 truncate">
                  {{ member.name }}
                </h3>
                <p class="text-sm text-gray-500">
                  {{ $t(member.titleKey) }}
                </p>
              </div>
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

const MEMBERS = [
  { name: 'Leslie Alexander', titleKey: 'about.leadership.roleCeo', imageSeed: 'leslie' },
  { name: 'Michael Foster', titleKey: 'about.leadership.roleCto', imageSeed: 'michael' },
  { name: 'Dries Vincent', titleKey: 'about.leadership.roleBusiness', imageSeed: 'dries' },
  { name: 'Lindsay Walton', titleKey: 'about.leadership.roleFrontend', imageSeed: 'lindsay' },
  { name: 'Courtney Henry', titleKey: 'about.leadership.roleDesigner', imageSeed: 'courtney' },
  { name: 'Tom Cook', titleKey: 'about.leadership.roleProduct', imageSeed: 'tom' },
]

export default {
  name: 'LeadershipSection',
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

    const members = computed(() =>
      MEMBERS.map((m) => ({
        ...m,
        image: `https://picsum.photos/seed/${m.imageSeed}/128/128`,
      }))
    )

    return { sectionRef, isInView, members }
  },
}
</script>

<style scoped>
.card-entrance {
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.card-entrance.is-visible {
  opacity: 1;
  transform: translateY(0);
}
</style>
