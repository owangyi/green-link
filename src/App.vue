<template>
  <div class="min-h-screen bg-white text-ink dark:bg-earth-800 dark:text-earth-50">
    <Banner />
    <Header />
    <main>
      <RouterView />
    </main>
    <Footer />
    <ContactSidebar />
  </div>
</template>

<script>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import ContactSidebar from './components/ContactSidebar.vue'
import Banner from './components/Banner.vue'

export default {
  name: 'App',
  components: {
    Header,
    Footer,
    ContactSidebar,
    Banner,
  }
}
</script>
