import { createI18n } from 'vue-i18n'
import zh from './locales/zh'
import en from './locales/en'

export default createI18n({
  legacy: false,
  locale: localStorage.getItem('locale') || 'zh',
  fallbackLocale: 'en',
  messages: { zh, en }
})
