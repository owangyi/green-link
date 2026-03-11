<template>
  <section id="products" class="bg-white">
    <div class="mx-auto px-6 lg:px-12 pt-24 lg:pt-32" style="max-width: 1600px">
      <!-- Header -->
      <div class="text-center mb-28">
        <h2 class="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-5">
          Discover What We <span class="text-emerald-500">Offer</span>
        </h2>
        <p class="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
          From mission-critical OTPs to enterprise voice — CPASS delivers the infrastructure global businesses trust.
        </p>
      </div>

      <!-- Sticky stacking cards -->
      <div class="relative mx-auto pb-24" style="max-width: 1200px">
        <div
          v-for="(card, index) in cards"
          :key="card.id"
          class="card-wrapper"
          :style="{
            position: 'sticky',
            top: `${96 + index * 20}px`,
            zIndex: index + 10,
            marginBottom: index < cards.length - 1 ? '240px' : '0',
          }"
        >
          <!-- Bounce entrance animation wrapper -->
          <div
            class="card-bounce"
            :class="{ 'is-visible': visibleCards.includes(index) }"
          >
            <!-- Scale / fade when being covered by next card -->
            <div
              class="card-surface rounded-3xl overflow-hidden shadow-xl"
              :style="{
                backgroundColor: card.bgColor,
                transform: `scale(${1 - coverFactors[index] * 0.04})`,
                opacity: 1 - coverFactors[index] * 0.75,
              }"
            >
              <div class="flex flex-col md:flex-row min-h-[460px]">
                <!-- Left: text content -->
                <div class="flex-1 flex flex-col justify-center p-10 md:p-14">
                  <h3 class="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-4">
                    {{ card.title }}
                  </h3>
                  <p class="text-base md:text-lg text-gray-600 leading-relaxed">
                    {{ card.desc }}
                  </p>
                </div>
                <!-- Right: image -->
                <div class="flex-1 flex items-center justify-center p-8 md:p-10">
                  <img
                    :src="card.image"
                    :alt="card.title"
                    class="rounded-2xl w-full max-w-[340px] object-cover shadow-lg"
                    style="aspect-ratio: 4 / 3"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ProductsSection',

  data() {
    return {
      visibleCards: [],
      coverFactors: [0, 0, 0],
      cards: [
        {
          id: 1,
          bgColor: '#f0fdf4',
          title: 'SMS & OTP Messaging — Global, Instant, Reliable.',
          desc: 'Deliver one-time passwords and high-volume marketing campaigns to 190+ countries in under two seconds. Intelligent fallback routing and real-time delivery reports keep every message on track.',
          image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&auto=format&fit=crop&q=80',
        },
        {
          id: 2,
          bgColor: '#eff6ff',
          title: 'Voice & SIP Trunking — Crystal-Clear, Enterprise-Grade.',
          desc: 'Power contact centres and business phone systems with HD-quality Voice APIs and SIP trunking across 32 global PoPs. 10,000+ concurrent channels with 99.99 % uptime, no compromise.',
          image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop&q=80',
        },
        {
          id: 3,
          bgColor: '#faf5ff',
          title: 'Developer-First APIs & SDKs — Integrate in Minutes.',
          desc: 'RESTful APIs, idiomatic SDKs for every major language, and an interactive sandbox get you from sign-up to first message in under five minutes. Webhooks, live logs, and a unified dashboard handle the rest.',
          image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
        },
      ],
    }
  },

  mounted() {
    this.$nextTick(() => {
      this._initObserver()
      window.addEventListener('scroll', this._onScroll, { passive: true })
      this._updateCoverFactors()
    })
  },

  beforeUnmount() {
    window.removeEventListener('scroll', this._onScroll)
    this._observer?.disconnect()
    if (this._rafId) cancelAnimationFrame(this._rafId)
  },

  methods: {
    _initObserver() {
      const targets = this.$el.querySelectorAll('.card-bounce')
      this._observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            const idx = [...targets].indexOf(entry.target)
            if (idx !== -1 && !this.visibleCards.includes(idx)) {
              this.visibleCards.push(idx)
              if (this.visibleCards.length === this.cards.length) {
                this._observer.disconnect()
              }
            }
          })
        },
        { threshold: 0.08 },
      )
      targets.forEach((el) => this._observer.observe(el))
    },

    _onScroll() {
      if (this._rafPending) return
      this._rafPending = true
      this._rafId = requestAnimationFrame(() => {
        this._rafPending = false
        this._updateCoverFactors()
      })
    },

    _updateCoverFactors() {
      const wrappers = this.$el.querySelectorAll('.card-wrapper')
      wrappers.forEach((wrapper, index) => {
        if (index >= this.cards.length - 1) return
        const cardBounce = wrapper.querySelector('.card-bounce')
        if (!cardBounce) return

        // Use the bounce wrapper's rect (unaffected by scale transform on card-surface)
        // to avoid feedback loops in the overlap calculation.
        const rect = cardBounce.getBoundingClientRect()
        const stickyTop = 96 + index * 20

        if (rect.top <= stickyTop + 2) {
          const nextBounce = wrappers[index + 1]?.querySelector('.card-bounce')
          if (nextBounce) {
            const nextRect = nextBounce.getBoundingClientRect()
            const overlap = stickyTop + cardBounce.offsetHeight - nextRect.top
            const factor = Math.max(0, Math.min(1, overlap / (cardBounce.offsetHeight * 0.65)))
            this.coverFactors[index] = factor
            return
          }
        }
        this.coverFactors[index] = 0
      })
    },
  },
}
</script>

<style scoped>
/* ── Bounce entrance ──────────────────────────────────────── */
.card-bounce {
  opacity: 0;
  transform: translateY(80px);
  transition:
    opacity 0.75s cubic-bezier(0.34, 1.56, 0.64, 1),
    transform 0.75s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.card-bounce.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger each card's entrance delay */
.card-wrapper:nth-child(1) .card-bounce {
  transition-delay: 0ms;
}
.card-wrapper:nth-child(2) .card-bounce {
  transition-delay: 130ms;
}
.card-wrapper:nth-child(3) .card-bounce {
  transition-delay: 260ms;
}

/* ── Cover / dim effect ───────────────────────────────────── */
.card-wrapper {
  /* Promote each sticky card to its own GPU compositing layer */
  transform: translateZ(0);
}

.card-surface {
  transition:
    transform 0.14s ease-out,
    opacity 0.14s ease-out;
  will-change: transform, opacity;
  backface-visibility: hidden;
}
</style>
