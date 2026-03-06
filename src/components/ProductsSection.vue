<template>
  <section id="products" class="py-24 lg:py-32 relative overflow-hidden bg-earth-100">
    <div
      ref="lineRef"
      class="absolute top-0 left-0 h-0.5 origin-left transition-all duration-700 ease-out"
      :style="{ background: 'linear-gradient(90deg, #00FF9D, transparent)', width: isInView ? '100%' : '0' }"
    />
    <div ref="sectionRef" class="container mx-auto px-6 lg:px-12">
      <div class="text-center mb-20">
        <h2 class="text-3xl md:text-4xl font-bold mb-6 text-earth-800">{{ $t('products.title') }}</h2>
        <p class="text-lg max-w-2xl mx-auto text-earth-600">{{ $t('products.subtitle') }}</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div
          v-for="product in products"
          :key="product.id"
          class="group rounded-2xl p-10 transition-all duration-300 border-2 border-earth-200 bg-white/90 hover:border-accent hover:shadow-lg hover:shadow-accent/10 product-card"
        >
          <div class="w-16 h-16 rounded-xl flex items-center justify-center mb-8 bg-earth-100 group-hover:bg-accent/10 transition-colors icon-wrap">
            <component :is="product.icon" class="w-8 h-8 text-earth-500 group-hover:text-accent transition-colors" />
          </div>
          <h3 class="text-xl font-bold mb-4 text-earth-800">{{ product.title }}</h3>
          <p class="mb-6 leading-relaxed text-earth-600">{{ product.desc }}</p>
          <ul class="space-y-3">
            <li v-for="f in product.features" :key="f" class="flex items-center gap-3 text-earth-600">
              <span class="w-1.5 h-1.5 rounded-full bg-earth-400 group-hover:bg-accent feature-dot transition-colors" />
              {{ f }}
            </li>
          </ul>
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
  },
}
</script>

<style scoped>
.text-accent { color: #00FF9D; }
.bg-accent\/10 { background-color: rgba(0, 255, 157, 0.1); }
</style>
