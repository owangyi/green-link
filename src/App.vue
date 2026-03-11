<template>
  <div class="min-h-screen bg-white text-ink dark:bg-earth-800 dark:text-earth-50">
    <Header />
    <main class="pt-20">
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

export default {
  name: 'App',
  components: {
    Header,
    Footer,
    ContactSidebar
  }
}
</script>
