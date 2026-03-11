<template>
  <div>
    <HeroSection />
    <PartnersSection />
    <ProductsSection />
    <SolutionSection />
    <TestimonialsSection />
    
  </div>
</template>

<script>
import HeroSection from '../components/HeroSection.vue'
import CtaSection from '../components/CtaSection.vue'
import SolutionSection from '../components/SolutionSection.vue'
import TestimonialsSection from '../components/TestimonialsSection.vue'
import ProductsSection from '../components/ProductsSection.vue'
import PartnersSection from '../components/PartnersSection.vue'

export default {
  name: 'HomePage',
  components: {
    HeroSection,
    CtaSection,
    ProductsSection,
    SolutionSection,
    TestimonialsSection,
    PartnersSection,
  },
}
</script>
