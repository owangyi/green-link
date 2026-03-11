<template>
  <section
    id="cta"
    class="relative py-20 lg:py-28 overflow-hidden bg-white"
  >
    <div class="container mx-auto px-6 lg:px-12 relative z-10">
      <div class="max-w-3xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-earth-900 mb-6">
          {{ $t('cta.title') }}
        </h2>
        <p class="text-lg md:text-xl text-earth-600 mb-10">
          {{ $t('cta.description') }}
        </p>
        <div class="flex flex-wrap gap-4 justify-center">
          <a
            :href="loginUrl"
            target="_blank"
            rel="noopener"
            class="btn-primary"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clip-rule="evenodd" /></svg>
            {{ $t('cta.button') }}
          </a>
          <a
            :href="apiDocsUrl"
            target="_blank"
            rel="noopener"
            class="btn-secondary border-earth-300 text-earth-800 hover:text-primary"
          >
            {{ $t('nav.apiDocs') }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'CtaSection',
  setup() {
    const loginUrl = 'http://47.129.60.215/#/login'
    const apiDocsUrl = 'http://47.129.60.215/docs/#/OTP'
    return { loginUrl, apiDocsUrl }
  },
}
</script>
