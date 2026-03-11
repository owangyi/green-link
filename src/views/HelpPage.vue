<template>
  <div class="min-h-screen bg-white">
    <section class="py-24 lg:py-32">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-5xl mx-auto">
          <!-- Two-column: Offset with supporting text -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <!-- Left: Title + intro -->
            <div class="lg:col-span-1">
              <h1 class="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {{ $t('help.title') }}
              </h1>
              <p class="text-base text-gray-500 leading-relaxed">
                {{ $t('help.intro') }}
                <a
                  href="https://t.me/Greenlink888"
                  target="_blank"
                  rel="noopener"
                  class="text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
                >
                  {{ $t('help.supportLink') }}
                </a>.
              </p>
            </div>

            <!-- Right: FAQ Q&A list -->
            <div class="lg:col-span-2 space-y-8">
              <div
                v-for="(item, index) in faqItems"
                :key="index"
                class="border-b border-gray-200 pb-8 last:border-0 last:pb-0"
              >
                <h2 class="text-base font-semibold text-gray-900 mb-2">{{ item.q }}</h2>
                <p class="text-sm text-gray-500 leading-relaxed">{{ item.a }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'HelpPage',
  computed: {
    faqItems() {
      const keys = ['delivery', 'payment', 'api', 'security', 'contact']
      return keys.map(key => ({
        q: this.$t(`help.faq.${key}.q`),
        a: this.$t(`help.faq.${key}.a`),
      }))
    },
  },
}
</script>
