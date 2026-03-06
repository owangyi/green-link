<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 earth-header"
    :class="scrolled ? 'py-3 shadow-sm' : 'py-5'"
  >
    <div class="container mx-auto px-4 flex items-center justify-between">
      <a href="#" class="flex items-center gap-2">
        <img src="/images/logo.jpg" alt="GreenLink" class="h-10 w-auto object-contain" />
        <span class="text-xl font-bold text-earth-800">GreenLink</span>
      </a>

      <!-- Desktop: Menu trigger for full-width flyout -->
      <nav class="hidden md:flex items-center gap-6">
        <button
          ref="menuBtnRef"
          type="button"
          class="flex items-center gap-2 text-earth-600 hover:text-accent transition-colors font-medium py-2"
          :class="{ 'text-accent': flyoutOpen }"
          :aria-expanded="flyoutOpen"
          aria-haspopup="true"
          @click="toggleFlyout"
        >
          <span>{{ t('nav.menu') }}</span>
          <svg
            class="w-4 h-4 transition-transform duration-200"
            :class="{ 'rotate-180': flyoutOpen }"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <a :href="loginUrl" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 bg-accent text-earth-800 rounded-lg hover:bg-primary-dark hover:text-white transition-colors font-medium">
          {{ t('nav.login') }}
        </a>
      </nav>

      <!-- Mobile: Hamburger -->
      <button
        class="md:hidden p-2 text-earth-600 hover:text-accent"
        :aria-expanded="mobileMenuOpen"
        aria-label="Toggle menu"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>

    <!-- Mobile dropdown (simple) -->
    <Transition name="slide">
      <div v-show="mobileMenuOpen" class="md:hidden absolute top-full left-0 right-0 earth-header border-t border-earth-200 shadow-lg">
        <nav class="container mx-auto px-4 py-4 flex flex-col gap-4">
          <a href="#products" class="text-earth-600 hover:text-accent py-2" @click="mobileMenuOpen = false">{{ t('nav.products') }}</a>
          <a :href="apiDocsUrl" target="_blank" rel="noopener noreferrer" class="text-earth-600 hover:text-accent py-2">{{ t('nav.api') }}</a>
          <button @click="handleMobileLocale" class="text-left text-earth-600 hover:text-accent py-2">{{ locale === 'zh' ? 'EN' : '中文' }}</button>
          <a :href="loginUrl" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 bg-accent text-earth-800 rounded-lg text-center font-medium">{{ t('nav.login') }}</a>
        </nav>
      </div>
    </Transition>

    <!-- Backdrop: outside click to close flyout -->
    <Transition name="fade">
      <div
        v-show="flyoutOpen"
        class="fixed inset-0 z-[998] bg-earth-800/20 backdrop-blur-sm md:block hidden"
        aria-hidden="true"
        @click="closeFlyout"
      />
    </Transition>

    <!-- Full-width flyout panel (Teleport to body) -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-show="flyoutOpen"
          class="fixed left-0 right-0 z-[999] earth-flyout shadow-xl border-b border-earth-200"
          :style="flyoutStyle"
          role="dialog"
          aria-label="Navigation menu"
          @keydown.escape="closeFlyout"
        >
          <div class="container mx-auto px-6 py-10 lg:px-12 lg:py-12">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10">
              <!-- Products -->
              <div>
                <h3 class="text-sm font-semibold uppercase tracking-wider text-earth-500 mb-4">{{ t('nav.products') }}</h3>
                <a
                  href="#products"
                  class="block py-2 text-earth-700 hover:text-accent font-medium transition-colors"
                  @click="closeFlyout"
                >
                  {{ t('products.title') }}
                </a>
                <div class="mt-3 space-y-2 border-t border-earth-200 pt-4">
                  <a href="#products" class="block text-earth-600 hover:text-accent text-sm transition-colors" @click="closeFlyout">{{ t('products.items.otp.title') }}</a>
                  <a href="#products" class="block text-earth-600 hover:text-accent text-sm transition-colors" @click="closeFlyout">{{ t('products.items.transactional.title') }}</a>
                  <a href="#products" class="block text-earth-600 hover:text-accent text-sm transition-colors" @click="closeFlyout">{{ t('products.items.marketing.title') }}</a>
                  <a href="#products" class="block text-earth-600 hover:text-accent text-sm transition-colors" @click="closeFlyout">{{ t('products.items.voice.title') }}</a>
                </div>
              </div>

              <!-- Resources -->
              <div>
                <h3 class="text-sm font-semibold uppercase tracking-wider text-earth-500 mb-4">{{ t('nav.resources') }}</h3>
                <a
                  :href="apiDocsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-2 py-2 text-earth-700 hover:text-accent font-medium transition-colors"
                  @click="closeFlyout"
                >
                  {{ t('nav.api') }}
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              </div>

              <!-- Language -->
              <div>
                <h3 class="text-sm font-semibold uppercase tracking-wider text-earth-500 mb-4">{{ t('nav.language') }}</h3>
                <button
                  type="button"
                  class="flex items-center gap-2 py-2 text-earth-700 hover:text-accent font-medium transition-colors"
                  @click="toggleLocale"
                >
                  {{ locale === 'zh' ? 'English' : '中文' }}
                </button>
              </div>

              <!-- CTA -->
              <div class="lg:col-span-1 flex flex-col justify-end">
                <a
                  :href="loginUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center px-6 py-3 bg-accent text-earth-800 rounded-lg hover:bg-primary-dark hover:text-white font-medium transition-colors"
                  @click="closeFlyout"
                >
                  {{ t('nav.login') }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useScroll } from '@vueuse/core'

export default {
  name: 'Header',
  setup() {
    const { t, locale } = useI18n()
    const { y } = useScroll(window, { behavior: 'smooth' })
    const scrolled = computed(() => y.value > 50)
    const loginUrl = 'http://47.129.60.215/#/login'
    const apiDocsUrl = 'http://47.129.60.215/docs/#/OTP'
    const mobileMenuOpen = ref(false)
    const flyoutOpen = ref(false)
    const menuBtnRef = ref(null)
    const flyoutStyle = ref('')

    const alignFlyout = () => {
      const header = document.querySelector('header')
      const headerHeight = header?.offsetHeight ?? 80
      flyoutStyle.value = `top: ${headerHeight}px;`
    }

    const toggleFlyout = () => {
      if (flyoutOpen.value) {
        flyoutOpen.value = false
        return
      }
      alignFlyout()
      requestAnimationFrame(() => { flyoutOpen.value = true })
    }

    const closeFlyout = () => {
      flyoutOpen.value = false
    }

    const toggleLocale = () => {
      locale.value = locale.value === 'zh' ? 'en' : 'zh'
    }

    const handleMobileLocale = () => {
      toggleLocale()
      mobileMenuOpen.value = false
    }

    const handleScrollResize = () => {
      if (flyoutOpen.value) alignFlyout()
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape') closeFlyout()
    }

    onMounted(() => {
      window.addEventListener('resize', handleScrollResize)
      window.addEventListener('scroll', handleScrollResize, { passive: true })
      document.addEventListener('keydown', handleEscape)
    })

    onUnmounted(() => {
      window.removeEventListener('resize', handleScrollResize)
      window.removeEventListener('scroll', handleScrollResize)
      document.removeEventListener('keydown', handleEscape)
    })

    return {
      t,
      locale,
      scrolled,
      loginUrl,
      apiDocsUrl,
      mobileMenuOpen,
      flyoutOpen,
      menuBtnRef,
      flyoutStyle,
      toggleFlyout,
      closeFlyout,
      toggleLocale,
      handleMobileLocale,
    }
  },
}
</script>

<style scoped>
.earth-header {
  background-color: rgba(250, 248, 245, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.earth-flyout {
  background-color: rgba(250, 248, 245, 0.98);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}
.text-accent { color: #00FF9D; }
.slide-enter-active,
.slide-leave-active { transition: all 0.3s ease; }
.slide-enter-from,
.slide-leave-to { opacity: 0; transform: translateY(-10px); }
.fade-enter-active,
.fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>
