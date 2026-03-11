<template>
  <div class="min-h-screen bg-white">
    <section class="py-24 lg:py-32">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-3xl md:text-4xl font-bold mb-6 text-earth-800">{{ $t('nav.help') }}</h1>
          <div class="w-20 h-0.5 mx-auto mb-10 bg-primary-dark rounded-full" />
          <p class="text-lg leading-relaxed text-earth-600">{{ $t('help.placeholder') }}</p>
          <!-- 后续可在此添加帮助中心内容 -->
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'HelpPage',
}
</script>
