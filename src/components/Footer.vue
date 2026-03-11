<template>
  <footer class="bg-emerald-50 text-emerald-900">
    <!-- CTA block -->
    <div class="border-b border-emerald-200">
      <div class="container mx-auto px-6 lg:px-12 py-12">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 class="text-xl md:text-2xl font-bold text-emerald-900 mb-2">{{ $t('footer.ctaTitle') }}</h3>
            <p class="text-emerald-700">{{ $t('footer.ctaDesc') }}</p>
          </div>
          <a
            :href="loginUrl"
            target="_blank"
            rel="noopener"
            class="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold bg-primary text-black hover:bg-primary-dark hover:text-black transition-colors"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clip-rule="evenodd" /></svg>
            {{ $t('footer.ctaButton') }}
          </a>
        </div>
      </div>
    </div>

    <!-- 4 columns -->
    <div class="container mx-auto px-6 lg:px-12 py-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
        <!-- Column 1: Brand -->
        <div>
          <img src="/images/logo.jpg" alt="GreenLink" class="h-10 w-auto mb-4 rounded-lg" />
          <p class="text-sm text-emerald-700 leading-relaxed">{{ $t('footer.brandDesc') }}</p>
        </div>

        <!-- Column 2: Products -->
        <div>
          <h4 class="font-semibold text-emerald-900 mb-4">{{ $t('footer.products') }}</h4>
          <ul class="space-y-3 text-sm">
            <li><a href="#products" class="text-emerald-700 hover:text-primary transition-colors">{{ $t('products.items.otp.title') }}</a></li>
            <li><a href="#products" class="text-emerald-700 hover:text-primary transition-colors">{{ $t('products.items.transactional.title') }}</a></li>
            <li><a href="#products" class="text-emerald-700 hover:text-primary transition-colors">{{ $t('products.items.marketing.title') }}</a></li>
            <li><a href="#products" class="text-emerald-700 hover:text-primary transition-colors">{{ $t('products.items.voice.title') }}</a></li>
          </ul>
        </div>

        <!-- Column 3: Resources -->
        <div>
          <h4 class="font-semibold text-emerald-900 mb-4">{{ $t('footer.resources') }}</h4>
          <ul class="space-y-3 text-sm">
           
            <li><a :href="apiDocsUrl" target="_blank" rel="noopener" class="text-emerald-700 hover:text-primary transition-colors">{{ $t('nav.apiDocs') }}</a></li>
            <li><a :href="loginUrl" target="_blank" rel="noopener" class="text-emerald-700 hover:text-primary transition-colors">{{ $t('nav.login') }}</a></li>
             <li><RouterLink to="/help" class="text-emerald-700 hover:text-primary transition-colors">{{ $t('nav.help') }}</RouterLink></li>
            <li><RouterLink to="/about" class="text-emerald-700 hover:text-primary transition-colors">{{ $t('nav.about') }}</RouterLink></li>
          </ul>
        </div>

        <!-- Column 4: Contact -->
        <div>
          <h4 class="font-semibold text-emerald-900 mb-4">{{ $t('footer.contact') }}</h4>
          <ul class="space-y-3 text-sm">
            <li><a :href="telegramUrl" target="_blank" rel="noopener" class="text-emerald-700 hover:text-primary transition-colors">{{ $t('footer.telegram') }}: {{ telegram }}</a></li>
            <li class="text-emerald-700">{{ $t('footer.workHoursDesc') }}</li>
          </ul>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-emerald-200 mt-10 pt-8 text-center text-sm text-emerald-600">
        {{ $t('footer.copyright', { year: new Date().getFullYear() }) }}
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  setup() {
    const telegram = '@Greenlink888'
    const telegramUrl = `https://t.me/${telegram.replace('@', '')}`
    const loginUrl = 'http://47.129.60.215/#/login'
    const apiDocsUrl = 'http://47.129.60.215/docs/#/OTP'
    return { telegram, telegramUrl, loginUrl, apiDocsUrl }
  },
}
</script>
