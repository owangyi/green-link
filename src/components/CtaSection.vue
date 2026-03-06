<template>
  <section
    id="cta"
    class="relative py-20 lg:py-28 overflow-hidden"
    :style="{ background: 'linear-gradient(135deg, #2d2a26 0%, #1a1917 50%, #0d0c0b 100%)' }"
  >
    <div class="absolute inset-0 opacity-30" style="background: linear-gradient(135deg, rgba(0, 255, 157, 0.08) 0%, transparent 50%);" />
    <div class="container mx-auto px-6 lg:px-12 relative z-10">
      <div class="max-w-3xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          {{ $t('cta.title') }}
        </h2>
        <p class="text-lg md:text-xl text-white/80 mb-10">
          {{ $t('cta.description') }}
        </p>
        <div class="flex flex-wrap gap-4 justify-center">
          <a
            :href="loginUrl"
            target="_blank"
            rel="noopener"
            class="cta-primary inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-lg transition-all duration-300"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clip-rule="evenodd" /></svg>
            {{ $t('cta.button') }}
          </a>
          <a
            :href="apiDocsUrl"
            target="_blank"
            rel="noopener"
            class="cta-secondary inline-flex items-center gap-2 px-8 py-4 border-2 font-semibold rounded-lg transition-all duration-300"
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

<style scoped>
.cta-primary {
  background: linear-gradient(135deg, #00FF9D 0%, #059669 100%);
  color: #1f2937;
}
.cta-primary:hover {
  background: linear-gradient(135deg, #00FF9D 0%, #047857 100%);
  color: white;
  box-shadow: 0 4px 20px rgba(0, 255, 157, 0.4);
}
.cta-secondary {
  border-color: rgba(255, 255, 255, 0.5);
  color: white;
  background: transparent;
}
.cta-secondary:hover {
  border-color: #00FF9D;
  background-color: rgba(0, 255, 157, 0.1);
  color: #00FF9D;
}
</style>
