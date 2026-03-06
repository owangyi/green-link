<template>
  <div class="min-h-screen bg-earth-100">
    <Header />
    <main class="pt-20">
      <Banner />
      <HeroSection />
      <CtaSection />
      <ProductsSection />
      <PartnersSection />
    </main>
    <Footer />
    <ContactSidebar />
  </div>
</template>

<script>
import Banner from './components/Banner.vue'
import Header from './components/Header.vue'
import HeroSection from './components/HeroSection.vue'
import CtaSection from './components/CtaSection.vue'
import ProductsSection from './components/ProductsSection.vue'
import PartnersSection from './components/PartnersSection.vue'
import Footer from './components/Footer.vue'
import ContactSidebar from './components/ContactSidebar.vue'

export default {
  name: 'App',
  components: {
    Banner,
    Header,
    HeroSection,
    CtaSection,
    ProductsSection,
    PartnersSection,
    Footer,
    ContactSidebar
  }
}
</script>
