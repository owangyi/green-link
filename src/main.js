import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import router from './router'
import './assets/main.css'
import zh from './locales/zh.js'
import en from './locales/en.js'

const LOCALE_STORAGE_KEY = 'greenlink_locale'
const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY)
const initialLocale = savedLocale === 'zh' || savedLocale === 'en' ? savedLocale : 'en'

const THEME_STORAGE_KEY = 'greenlink_theme'
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
const initialTheme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : (prefersDark ? 'dark' : 'light')
document.documentElement.classList.toggle('dark', initialTheme === 'dark')

const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: 'en',
  messages: { zh, en }
})

createApp(App).use(router).use(i18n).mount('#app')
