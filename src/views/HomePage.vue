<template>
  <div>
    <Banner />
    <HeroSection />
    <PartnersSection />
    <ProductsSection />
    <FeaturesSection />
    <CtaSection />
  </div>
</template>

<script>
import Banner from '../components/Banner.vue'
import HeroSection from '../components/HeroSection.vue'
import CtaSection from '../components/CtaSection.vue'
import FeaturesSection from '../components/FeaturesSection.vue'
import ProductsSection from '../components/ProductsSection.vue'
import PartnersSection from '../components/PartnersSection.vue'

export default {
  name: 'HomePage',
  components: {
    Banner,
    HeroSection,
    CtaSection,
    ProductsSection,
    FeaturesSection,
    PartnersSection,
  },
}
</script>
