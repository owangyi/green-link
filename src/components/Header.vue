<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 earth-header"
    :class="scrolled ? 'py-3 shadow-sm' : 'py-5'"
  >
    <div class="container mx-auto px-4 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
      <RouterLink to="/" class="flex items-center gap-3 justify-self-start">
        <img src="/images/logo.jpg" alt="GreenLink" class="h-12 md:h-14 w-auto object-contain" />
        <span class="text-2xl font-bold text-ink dark:text-earth-50">GreenLink</span>
      </RouterLink>

      <!-- Desktop: Direct nav links (centered) -->
      <nav class="hidden md:flex items-center justify-center gap-6">
        <RouterLink to="/" class="nav-link">{{ t('nav.home') }}</RouterLink>

        <!-- Products with flyout -->
        <div
          ref="productsRef"
          class="relative"
          @mouseenter="productFlyoutOpen = true"
          @mouseleave="productFlyoutOpen = false"
        >
          <button
            type="button"
            class="nav-link flex items-center gap-1 border-0 bg-transparent cursor-pointer p-0"
            :class="{ 'text-primary-dark': productFlyoutOpen }"
          >
            {{ t('nav.products') }}
            <ChevronDown
              class="w-4 h-4 transition-transform duration-200"
              :class="{ 'rotate-180': productFlyoutOpen }"
            />
          </button>

          <!-- Flyout panel -->
          <Transition
            enter-active-class="transition ease-out duration-200"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-150"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1"
          >
            <div
              v-show="productFlyoutOpen"
              class="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-[100]"
            >
              <div class="flyout-panel w-80 rounded-xl shadow-xl border border-earth-200 overflow-hidden">
                <div class="p-4 space-y-1">
                  <a
                    v-for="item in productItems"
                    :key="item.id"
                    href="/#products"
                    class="flyout-item flex gap-4 p-3 rounded-lg hover:bg-earth-50 transition-colors"
                  >
                    <div class="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-earth-100 text-earth-500">
                      <component :is="item.icon" class="w-5 h-5" />
                    </div>
                    <div class="min-w-0">
                      <div class="font-semibold text-earth-800">{{ t(item.titleKey) }}</div>
                      <div class="text-sm text-earth-500 mt-0.5">{{ t(item.descKey) }}</div>
                    </div>
                  </a>
                </div>
                <div class="border-t border-earth-200 p-4 flex gap-3">
                  <a
                    :href="loginUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flyout-btn flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-earth-200 text-earth-700 hover:border-primary-dark hover:text-primary-dark transition-colors text-sm font-medium"
                  >
                    <Play class="w-4 h-4" />
                    {{ t('nav.flyout.getStarted') }}
                  </a>
                  <a
                    :href="telegramUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flyout-btn flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-earth-200 text-earth-700 hover:border-primary-dark hover:text-primary-dark transition-colors text-sm font-medium"
                  >
                    <Phone class="w-4 h-4" />
                    {{ t('nav.flyout.contact') }}
                  </a>
                </div>
              </div>
            </div>
          </Transition>
        </div>

        <!-- Features with flyout -->
        <div
          ref="featuresRef"
          class="relative"
          @mouseenter="featureFlyoutOpen = true"
          @mouseleave="featureFlyoutOpen = false"
        >
          <button
            type="button"
            class="nav-link flex items-center gap-1 border-0 bg-transparent cursor-pointer p-0"
            :class="{ 'text-primary-dark': featureFlyoutOpen }"
          >
            {{ t('nav.features') }}
            <ChevronDown
              class="w-4 h-4 transition-transform duration-200"
              :class="{ 'rotate-180': featureFlyoutOpen }"
            />
          </button>

          <Transition
            enter-active-class="transition ease-out duration-200"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-150"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1"
          >
            <div v-show="featureFlyoutOpen" class="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-[100]">
              <div class="flyout-panel w-80 rounded-xl shadow-xl border border-earth-200 overflow-hidden">
                <div class="p-4 space-y-1">
                  <a
                    v-for="item in featureItems"
                    :key="item.id"
                    href="/#features"
                    class="flyout-item flex gap-4 p-3 rounded-lg hover:bg-earth-50 transition-colors"
                  >
                    <div class="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-earth-100 text-earth-500">
                      <component :is="item.icon" class="w-5 h-5" />
                    </div>
                    <div class="min-w-0">
                      <div class="font-semibold text-earth-800">{{ t(item.titleKey) }}</div>
                      <div class="text-sm text-earth-500 mt-0.5">{{ t(item.descKey) }}</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </Transition>
        </div>

        <a :href="apiDocsUrl" target="_blank" rel="noopener noreferrer" class="nav-link">{{ t('nav.api') }}</a>
        <RouterLink to="/about" class="nav-link">{{ t('nav.about') }}</RouterLink>
        <RouterLink to="/help" class="nav-link">{{ t('nav.help') }}</RouterLink>
      </nav>

      <!-- Desktop: Right actions (theme + language + login) -->
      <div class="hidden md:flex justify-end items-center gap-5">
        <button
          type="button"
          class="nav-link flex items-center gap-2 border-0 bg-transparent cursor-pointer p-0"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <Moon v-if="!isDark" class="w-4 h-4" />
          <Sun v-else class="w-4 h-4" />
          <span class="hidden lg:inline">{{ isDark ? 'Dark' : 'Light' }}</span>
        </button>

        <div ref="localeMenuRef" class="relative">
          <button
            ref="localeButtonRef"
            type="button"
            class="nav-link flex items-center gap-1.5 border-0 bg-transparent cursor-pointer p-0"
            :class="{ 'text-primary-dark': localeMenuOpen }"
            aria-haspopup="menu"
            :aria-expanded="localeMenuOpen"
            @click="localeMenuOpen = !localeMenuOpen"
          >
            <Globe class="w-4 h-4" />
            <span>{{ currentLocaleLabel }}</span>
            <ChevronDown class="w-4 h-4 transition-transform duration-200" :class="{ 'rotate-180': localeMenuOpen }" />
          </button>

          <Transition
            enter-active-class="transition ease-out duration-200"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-150"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1"
          >
            <div v-show="localeMenuOpen" class="absolute right-0 top-full pt-2 z-[110]">
              <div class="flyout-panel w-44 rounded-xl shadow-xl border border-earth-200 overflow-hidden">
                <button
                  v-for="opt in localeOptions"
                  :key="opt.value"
                  type="button"
                  class="locale-item w-full text-left px-4 py-3 text-sm hover:bg-earth-50 transition-colors"
                  :class="{ 'locale-item-active': opt.value === locale }"
                  @click="setLocale(opt.value)"
                >
                  {{ opt.label }}
                </button>
              </div>
            </div>
          </Transition>
        </div>

        <a
          :href="loginUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="login-link flex items-center gap-1.5"
        >
          {{ t('nav.login') }}
          <ArrowRight class="w-4 h-4" />
        </a>
      </div>

      <!-- Mobile: Hamburger -->
      <button
        class="md:hidden p-2 nav-link justify-self-end col-start-3"
        :aria-expanded="mobileMenuOpen"
        aria-label="Toggle menu"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>

    <!-- Mobile dropdown -->
    <Transition name="slide">
      <div
        v-show="mobileMenuOpen"
        class="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-earth-800 border-t border-earth-200 dark:border-earth-700 shadow-lg"
      >
        <nav class="container mx-auto px-4 py-4 flex flex-col gap-4">
          <RouterLink to="/" class="nav-link-mobile py-2" @click="mobileMenuOpen = false">{{ t('nav.home') }}</RouterLink>
          <a href="/#features" class="nav-link-mobile py-2" @click="mobileMenuOpen = false">{{ t('nav.features') }}</a>
          <a href="/#products" class="nav-link-mobile py-2" @click="mobileMenuOpen = false">{{ t('nav.products') }}</a>
          <a :href="apiDocsUrl" target="_blank" rel="noopener noreferrer" class="nav-link-mobile py-2">{{ t('nav.api') }}</a>
          <RouterLink to="/about" class="nav-link-mobile py-2" @click="mobileMenuOpen = false">{{ t('nav.about') }}</RouterLink>
          <RouterLink to="/help" class="nav-link-mobile py-2" @click="mobileMenuOpen = false">{{ t('nav.help') }}</RouterLink>
          <div class="pt-2 border-t border-earth-200">
            <div class="text-xs font-semibold text-earth-500 mb-2">Theme</div>
            <button
              type="button"
              class="nav-link-mobile text-left py-2 px-2 rounded-md hover:bg-earth-50 transition-colors flex items-center gap-2"
              @click="toggleTheme"
            >
              <Moon v-if="!isDark" class="w-4 h-4" />
              <Sun v-else class="w-4 h-4" />
              <span>{{ isDark ? 'Dark' : 'Light' }}</span>
            </button>
          </div>
          <div class="pt-2 border-t border-earth-200">
            <div class="text-xs font-semibold text-earth-500 mb-2">{{ t('nav.language') }}</div>
            <div class="flex flex-col gap-1">
              <button
                v-for="opt in localeOptions"
                :key="opt.value"
                type="button"
                class="nav-link-mobile text-left py-2 px-2 rounded-md hover:bg-earth-50 transition-colors"
                :class="{ 'bg-earth-50 text-primary-dark': opt.value === locale }"
                @click="setLocale(opt.value); mobileMenuOpen = false"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>
          <a :href="loginUrl" target="_blank" rel="noopener noreferrer" class="login-link-mobile flex items-center gap-1.5 py-2" @click="mobileMenuOpen = false">
            {{ t('nav.login') }}
            <ArrowRight class="w-4 h-4" />
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useScroll, onClickOutside } from '@vueuse/core'
import { ChevronDown, ArrowRight, Smartphone, FileText, Megaphone, Bell, Play, Phone, Globe, Sun, Moon } from 'lucide-vue-next'

export default {
  name: 'Header',
  components: { ChevronDown, ArrowRight, Smartphone, FileText, Megaphone, Bell, Play, Phone, Globe, Sun, Moon },
  setup() {
    const { t, locale } = useI18n()
    const { y } = useScroll(window, { behavior: 'smooth' })
    const scrolled = computed(() => y.value > 50)
    const loginUrl = 'http://47.129.60.215/#/login'
    const apiDocsUrl = 'http://47.129.60.215/docs/#/OTP'
    const telegramUrl = 'https://t.me/Greenlink888'
    const mobileMenuOpen = ref(false)
    const productFlyoutOpen = ref(false)
    const productsRef = ref(null)
    const featureFlyoutOpen = ref(false)
    const featuresRef = ref(null)

    const THEME_STORAGE_KEY = 'greenlink_theme'
    const isDark = ref(false)
    const syncIsDark = () => {
      isDark.value = document.documentElement.classList.contains('dark')
    }
    syncIsDark()
    const toggleTheme = () => {
      const nextIsDark = !document.documentElement.classList.contains('dark')
      document.documentElement.classList.toggle('dark', nextIsDark)
      localStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? 'dark' : 'light')
      syncIsDark()
    }

    const LOCALE_STORAGE_KEY = 'greenlink_locale'
    const localeMenuOpen = ref(false)
    const localeMenuRef = ref(null)
    const localeButtonRef = ref(null)

    const productItems = [
      { id: 1, icon: Smartphone, titleKey: 'products.items.otp.title', descKey: 'products.items.otp.desc' },
      { id: 2, icon: FileText, titleKey: 'products.items.transactional.title', descKey: 'products.items.transactional.desc' },
      { id: 3, icon: Megaphone, titleKey: 'products.items.marketing.title', descKey: 'products.items.marketing.desc' },
      { id: 4, icon: Bell, titleKey: 'products.items.voice.title', descKey: 'products.items.voice.desc' },
    ]

    const featureItems = [
      { id: 1, icon: Smartphone, titleKey: 'features.items.reliable.title', descKey: 'features.items.reliable.desc' },
      { id: 2, icon: FileText, titleKey: 'features.items.secure.title', descKey: 'features.items.secure.desc' },
      { id: 3, icon: Megaphone, titleKey: 'features.items.support.title', descKey: 'features.items.support.desc' },
    ]

    const localeOptions = computed(() => [
      { value: 'zh', label: '简体中文' },
      { value: 'en', label: 'English' },
    ])

    const currentLocaleLabel = computed(() => {
      const hit = localeOptions.value.find((o) => o.value === locale.value)
      return hit?.label || locale.value
    })

    const setLocale = (next) => {
      if (next !== 'zh' && next !== 'en') return
      locale.value = next
      localStorage.setItem(LOCALE_STORAGE_KEY, next)
      localeMenuOpen.value = false
    }

    onClickOutside(localeMenuRef, () => {
      localeMenuOpen.value = false
    })

    return {
      t,
      locale,
      scrolled,
      loginUrl,
      apiDocsUrl,
      telegramUrl,
      mobileMenuOpen,
      productFlyoutOpen,
      productsRef,
      productItems,
      featureFlyoutOpen,
      featuresRef,
      featureItems,
      isDark,
      toggleTheme,
      localeMenuOpen,
      localeMenuRef,
      localeButtonRef,
      localeOptions,
      currentLocaleLabel,
      setLocale,
    }
  },
}
</script>
