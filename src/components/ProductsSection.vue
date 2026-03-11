<template>
  <section id="products" class="py-24 lg:py-32 relative overflow-hidden bg-white">
    <div
      ref="lineRef"
      class="absolute top-0 left-0 h-0.5 origin-left transition-all duration-700 ease-out bg-gradient-to-r from-primary via-primary-soft to-transparent"
      :style="{ width: isInView ? '100%' : '0' }"
    />
    <div ref="sectionRef" class="container mx-auto px-6 lg:px-12">
      <div class="text-center mb-20">
        <h2 class="text-3xl md:text-4xl font-bold mb-6 text-earth-800">{{ $t('products.title') }}</h2>
        <p class="text-lg max-w-2xl mx-auto text-earth-600">{{ $t('products.subtitle') }}</p>
      </div>

      <div class="relative max-w-5xl mx-auto">
        <transition name="product-switch" mode="out-in">
          <div
            v-if="products[activeIndex]"
            :key="products[activeIndex].id"
            class="group relative rounded-[32px] px-8 py-10 md:px-12 md:py-14 border border-earth-200/70 shadow-soft backdrop-blur-sm
                   bg-amber-50 md:bg-opacity-100 bg-opacity-100
                   transition-all duration-700 ease-out product-card"
            :class="cardBgClass"
            :style="{
              opacity: isInView ? 1 : 0,
              transform: isInView
                ? 'translateY(0)'
                : 'translateY(40px)'
            }"
          >
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div class="max-w-xl">
                <p class="text-xs md:text-sm font-semibold tracking-[0.22em] uppercase text-primary-dark mb-3 md:mb-4">
                  {{ products[activeIndex].badge || $t('products.title') }}
                </p>
                <h3 class="text-2xl md:text-3xl font-bold mb-3 md:mb-4 text-earth-900">
                  {{ products[activeIndex].title }}
                </h3>
                <p class="text-earth-700 mb-5 md:mb-6">
                  {{ products[activeIndex].desc }}
                </p>
                <ul class="space-y-3 text-sm md:text-base">
                  <li
                    v-for="f in products[activeIndex].features"
                    :key="f"
                    class="flex items-center gap-3 text-earth-700"
                  >
                    <span class="w-1.5 h-1.5 rounded-full bg-earth-500" />
                    {{ f }}
                  </li>
                </ul>
              </div>

              <!-- 右侧小插画：保留 icon + 简单卡片感 -->
              <div class="flex-1 flex items-center justify-center">
                <div
                  class="relative w-28 h-32 md:w-32 md:h-36 rounded-3xl bg-gradient-to-br from-primary-soft to-emerald-300 shadow-lg flex items-center justify-center"
                >
                  <div
                    class="absolute -top-4 -right-4 w-16 h-10 rounded-2xl bg-white/40 blur-xl"
                  />
                  <div
                    class="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/80 flex items-center justify-center shadow-md"
                  >
                    <component
                      :is="products[activeIndex].icon"
                      class="w-8 h-8 md:w-9 md:h-9 text-primary"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </transition>

        <!-- 切换按钮 -->
        <div class="flex justify-center gap-3 mt-8">
          <button
            v-for="(product, index) in products"
            :key="product.id"
            type="button"
            class="relative h-2.5 rounded-full transition-all duration-300"
            :class="index === activeIndex ? 'w-8 bg-primary' : 'w-2.5 bg-earth-300 hover:bg-earth-400'"
            @click="setActive(index)"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { useIntersectionObserver } from '@vueuse/core'
import { ref } from 'vue'
import { Smartphone, FileText, Megaphone, Bell } from 'lucide-vue-next'

export default {
  name: 'ProductsSection',
  components: { Smartphone, FileText, Megaphone, Bell },
  data() {
    return {
      activeIndex: 0,
    }
  },
  setup() {
    const sectionRef = ref(null)
    const lineRef = ref(null)
    const isInView = ref(false)
    useIntersectionObserver(sectionRef, ([{ isIntersecting }]) => { if (isIntersecting) isInView.value = true }, { threshold: 0.1 })
    return { sectionRef, lineRef, isInView }
  },
  computed: {
    products() {
      const getFeatures = (base) => [`${base}.f1`, `${base}.f2`, `${base}.f3`].map((k) => this.$t(k)).filter(Boolean)
      return [
        { id: 1, icon: Smartphone, title: this.$t('products.items.otp.title'), desc: this.$t('products.items.otp.desc'), features: getFeatures('products.items.otp') },
        { id: 2, icon: FileText, title: this.$t('products.items.transactional.title'), desc: this.$t('products.items.transactional.desc'), features: getFeatures('products.items.transactional') },
        { id: 3, icon: Megaphone, title: this.$t('products.items.marketing.title'), desc: this.$t('products.items.marketing.desc'), features: getFeatures('products.items.marketing') },
        { id: 4, icon: Bell, title: this.$t('products.items.voice.title'), desc: this.$t('products.items.voice.desc'), features: getFeatures('products.items.voice') },
      ]
    },
    cardBgClass() {
      const map = ['bg-amber-50', 'bg-primary-soft', 'bg-emerald-50', 'bg-earth-50']
      return map[this.activeIndex] || 'bg-amber-50'
    },
  },
  methods: {
    setActive(index) {
      this.activeIndex = index
    },
  },
}
</script>

<style scoped>
.product-switch-enter-active,
.product-switch-leave-active {
  transition: all 400ms ease;
}

.product-switch-enter-from {
  opacity: 0;
  transform: translateY(24px);
}

.product-switch-leave-to {
  opacity: 0;
  transform: translateY(-24px);
}
</style>
