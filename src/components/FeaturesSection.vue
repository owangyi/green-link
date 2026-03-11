<template>
  <section id="features" class="relative py-24 lg:py-32 bg-[#f8fafc] overflow-hidden">
    <!-- Ambient glow -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div
        class="absolute -top-24 left-1/3 w-[700px] h-[400px] rounded-full blur-3xl"
        style="background: radial-gradient(ellipse, rgba(52,211,153,0.06) 0%, transparent 70%)"
      />
      <div
        class="absolute bottom-0 right-1/4 w-[500px] h-[300px] rounded-full blur-3xl"
        style="background: radial-gradient(ellipse, rgba(16,185,129,0.04) 0%, transparent 70%)"
      />
    </div>

    <div ref="sectionRef" class="container mx-auto px-6 lg:px-12 relative z-10">
      <!-- Section header -->
      <div class="text-center mb-14">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-mono font-medium mb-5">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          PLATFORM CAPABILITIES
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight leading-tight">
          Built for Mission-Critical Scale
        </h2>
        <p class="text-base md:text-lg text-gray-400 max-w-lg mx-auto leading-relaxed">
          Every layer engineered for reliability, speed, and developer experience.
        </p>
      </div>

      <!-- ─── Bento Grid ─── -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:grid-rows-[auto_auto]">

        <!-- ── Card 1: Global OTP & MTK (col-span-2) ── -->
        <div
          class="bento-card group md:col-span-2 rounded-2xl border border-gray-200 bg-white p-7 overflow-hidden relative cursor-default select-none card-entrance"
          :class="{ 'is-visible': sectionVisible }"
        >
          <div class="glow-border absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div class="relative z-10 flex flex-col lg:flex-row gap-6">
            <!-- Left content -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-4">
                <span class="text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md tracking-wide">OTP · MKT</span>
                <span class="text-[10px] text-gray-400 font-mono">v1.messaging</span>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-3 tracking-tight">Global OTP &amp; MTK Messaging</h3>
              <p class="text-sm text-gray-500 leading-relaxed mb-6 max-w-sm">
                Deliver mission-critical OTPs and high-volume Marketing texts with intelligent fallback routing.
              </p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in otpTags"
                  :key="tag"
                  class="text-[11px] text-gray-500 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-full font-medium"
                >{{ tag }}</span>
              </div>
            </div>

            <!-- Terminal window -->
            <div class="lg:w-72 xl:w-80 shrink-0">
              <div class="rounded-xl overflow-hidden bg-[#0d1117] border border-[#30363d] shadow-2xl">
                <!-- macOS title bar -->
                <div class="flex items-center gap-1.5 px-3 py-2 bg-[#161b22] border-b border-[#30363d]">
                  <span class="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span class="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span class="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  <span class="ml-3 text-[9px] text-[#8b949e] font-mono truncate">POST /v1/sms/send</span>
                </div>
                <!-- Code -->
                <div class="p-4 font-mono text-[11px] leading-[1.7] space-y-0">
                  <p><span class="text-[#79c0ff]">POST</span> <span class="text-[#a5d6ff]">/v1/sms/send</span> <span class="text-[#8b949e]">HTTP/1.1</span></p>
                  <p class="text-[#8b949e]">Authorization: Bearer sk_live_<span class="tracking-widest">••••••••</span></p>
                  <p class="text-[#8b949e] mt-1">{</p>
                  <p class="pl-4"><span class="text-[#7ee787]">"type"</span><span class="text-white">: </span><span class="text-[#a5d6ff]">"OTP"</span><span class="text-[#8b949e]">,</span></p>
                  <p class="pl-4"><span class="text-[#7ee787]">"to"</span><span class="text-white">: </span><span class="text-[#a5d6ff]">"+1 234 567 8900"</span><span class="text-[#8b949e]">,</span></p>
                  <p class="pl-4"><span class="text-[#7ee787]">"message"</span><span class="text-white">: </span><span class="text-[#a5d6ff]">"Your code: 847291"</span><span class="text-[#8b949e]">,</span></p>
                  <p class="pl-4"><span class="text-[#7ee787]">"fallback"</span><span class="text-white">: </span><span class="text-[#79c0ff]">true</span></p>
                  <p class="text-[#8b949e]">}</p>
                  <div class="mt-2 pt-2 border-t border-[#30363d] flex items-center gap-2">
                    <span class="text-[#3fb950] text-xs">✓</span>
                    <span class="text-[#3fb950]">200 OK</span>
                    <span class="text-[#8b949e]">· 81ms · delivered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ── Card 2: SIP Trunking & Voice (row-span-2) ── -->
        <div
          class="bento-card group md:col-span-1 md:row-span-2 rounded-2xl border border-gray-200 bg-white p-7 overflow-hidden relative cursor-default select-none card-entrance card-entrance-delay-1"
          :class="{ 'is-visible': sectionVisible }"
        >
          <div class="glow-border absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div class="relative z-10 flex flex-col h-full min-h-[420px] md:min-h-0">
            <div class="mb-5">
              <span class="text-[10px] font-mono font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md tracking-wide">VOICE · SIP</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3 tracking-tight">Crystal-Clear Voice &amp; SIP</h3>
            <p class="text-sm text-gray-500 leading-relaxed">
              Enterprise-grade SIP trunking and Voice APIs for seamless global communication.
            </p>

            <!-- Soundwave visualizer -->
            <div class="flex-1 flex flex-col items-center justify-center py-6">
              <!-- Equalizer bars: bottom-aligned, scaleY animated -->
              <div class="flex items-end justify-center gap-[4px] h-28 w-full px-2">
                <div
                  v-for="n in 28"
                  :key="n"
                  class="soundwave-bar flex-1 rounded-t-sm"
                  :style="soundwaveStyle(n)"
                />
              </div>
              <!-- Baseline rule -->
              <div class="w-full h-px bg-emerald-500/20 mt-0" />
              <div class="mt-3 text-center">
                <div class="text-[10px] text-gray-400 font-mono tracking-widest uppercase mb-1">Live · HD Voice Active</div>
                <div class="flex items-center justify-center gap-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span class="text-xs text-emerald-600 font-semibold">Connected</span>
                </div>
              </div>
            </div>

            <!-- SIP stats -->
            <div class="mt-auto pt-5 border-t border-gray-100 space-y-3">
              <div v-for="stat in sipStats" :key="stat.label" class="flex items-center justify-between">
                <span class="text-xs text-gray-400">{{ stat.label }}</span>
                <span class="text-xs font-mono font-semibold text-gray-700">{{ stat.value }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- ── Card 3: Infrastructure Metrics ── -->
        <div
          ref="metricsCard"
          class="bento-card group md:col-span-1 rounded-2xl border border-gray-200 bg-white p-7 overflow-hidden relative cursor-default select-none card-entrance card-entrance-delay-2"
          :class="{ 'is-visible': sectionVisible }"
        >
          <div class="glow-border absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div class="relative z-10">
            <div class="flex items-center gap-2 mb-6">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span class="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Infrastructure Metrics</span>
            </div>

            <div class="grid grid-cols-3 gap-2 mb-6">
              <div class="text-center">
                <div class="text-[22px] xl:text-[26px] font-black font-mono tabular-nums leading-none mb-2 metric-num">
                  {{ displayUptime }}
                </div>
                <div class="text-[9px] text-gray-400 font-semibold uppercase tracking-widest">Uptime SLA</div>
              </div>
              <div class="text-center">
                <div class="text-[22px] xl:text-[26px] font-black font-mono tabular-nums leading-none mb-2 metric-num">
                  {{ displayDelivery }}
                </div>
                <div class="text-[9px] text-gray-400 font-semibold uppercase tracking-widest">Avg Delivery</div>
              </div>
              <div class="text-center">
                <div class="text-[22px] xl:text-[26px] font-black font-mono tabular-nums leading-none mb-2 metric-num">
                  {{ displayTps }}
                </div>
                <div class="text-[9px] text-gray-400 font-semibold uppercase tracking-widest">OTPs/min</div>
              </div>
            </div>

            <!-- Sparkline -->
            <div class="flex items-end gap-px h-10 mt-1">
              <div
                v-for="(h, i) in sparklineBars"
                :key="i"
                class="flex-1 rounded-sm sparkline-bar"
                :style="{ height: h + '%', background: `rgba(52,211,153,${0.2 + h / 200})`, animationDelay: i * 35 + 'ms' }"
              />
            </div>
          </div>
        </div>

        <!-- ── Card 4: Bank-Grade Security ── -->
        <div
          class="bento-card group md:col-span-1 rounded-2xl border border-gray-200 bg-white p-7 overflow-hidden relative cursor-default select-none card-entrance card-entrance-delay-3"
          :class="{ 'is-visible': sectionVisible }"
        >
          <div class="glow-border absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div class="relative z-10 flex flex-col h-full">
            <!-- Shield icon -->
            <div class="mb-5">
              <div class="shield-glow w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br from-emerald-50 to-green-100 border border-emerald-200">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="text-emerald-600">
                  <path
                    d="M9 12.75l2.25 2.25L15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                    stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>

            <h3 class="text-lg font-bold text-gray-900 mb-2 tracking-tight">Bank-Grade Security</h3>
            <p class="text-sm text-gray-500 leading-relaxed mb-6">
              End-to-end encryption, GDPR compliance, and real-time audit logs.
            </p>

            <!-- Compliance badges -->
            <div class="flex flex-wrap gap-2 mt-auto">
              <span
                v-for="badge in complianceBadges"
                :key="badge"
                class="text-[10px] font-mono font-bold text-gray-600 bg-gray-50 border border-gray-200 px-2 py-1 rounded tracking-wider"
              >{{ badge }}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'FeaturesSection',

  data() {
    return {
      sectionVisible: false,
      metricsAnimated: false,
      uptime: 0,
      deliveryTime: 0,
      tps: 0,
      otpTags: ['Intelligent Routing', 'Fallback Logic', '190+ Countries', 'Real-time DLR'],
      sipStats: [
        { label: 'Concurrent Channels', value: '10,000+' },
        { label: 'Global PoPs', value: '32 Locations' },
        { label: 'Voice Codec', value: 'G.711 / G.722' },
        { label: 'MOS Score', value: '≥ 4.3' },
      ],
      complianceBadges: ['GDPR', 'ISO 27001', 'SOC 2', 'TLS 1.3', 'AES-256'],
      sparklineBars: [28, 52, 38, 72, 45, 88, 55, 95, 70, 60, 82, 50, 78, 92, 65, 85, 42, 75, 90, 68],
      observer: null,
      metricsObserver: null,
    }
  },

  computed: {
    displayUptime() {
      return this.uptime.toFixed(2) + '%'
    },
    displayDelivery() {
      return this.deliveryTime.toFixed(1) + 's'
    },
    displayTps() {
      const v = Math.floor(this.tps)
      return v >= 1000 ? '1000+' : v + ''
    },
  },

  mounted() {
    this.$nextTick(() => {
      this.initSectionObserver()
      this.initMetricsObserver()
    })
  },

  beforeUnmount() {
    if (this.observer) this.observer.disconnect()
    if (this.metricsObserver) this.metricsObserver.disconnect()
  },

  methods: {
    soundwaveStyle(n) {
      // Each bar's "natural" height in px — bell-curve shape peaks toward center
      const barHeights = [
        18, 26, 34, 44, 52, 62, 72, 80, 88, 92, 96, 100, 96, 92, 88,
        80, 72, 62, 52, 44, 38, 30, 24, 20, 30, 40, 32, 22,
      ]
      const durations = [
        0.62, 0.78, 0.55, 0.9, 0.68, 0.5, 0.82, 0.72, 0.6, 0.88, 0.52,
        0.7, 0.58, 0.85, 0.65, 0.75, 0.56, 0.92, 0.64, 0.8, 0.54, 0.7,
        0.66, 0.84, 0.58, 0.76, 0.62, 0.88,
      ]
      const delays = [
        0, 0.1, 0.2, 0.05, 0.28, 0.15, 0.08, 0.32, 0.18, 0.03, 0.25,
        0.12, 0.22, 0.06, 0.3, 0.16, 0.08, 0.26, 0.14, 0.04, 0.22,
        0.18, 0.1, 0.3, 0.07, 0.2, 0.14, 0.26,
      ]
      const idx = (n - 1) % 28
      const h = barHeights[idx]
      // Intensity-based gradient: taller bars are richer green
      const intensity = h / 100
      const color1 = intensity > 0.7 ? '#059669' : '#10b981'
      const color2 = intensity > 0.7 ? '#34d399' : '#6ee7b7'
      return {
        height: h + 'px',
        background: `linear-gradient(to top, ${color1}, ${color2})`,
        transformOrigin: 'bottom',
        animationName: 'soundwaveScale',
        animationDuration: durations[idx] + 's',
        animationDelay: delays[idx] + 's',
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
        animationDirection: 'alternate',
        animationFillMode: 'both',
      }
    },

    initSectionObserver() {
      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.sectionVisible = true
            this.observer.disconnect()
          }
        },
        { threshold: 0.08 },
      )
      if (this.$refs.sectionRef) {
        this.observer.observe(this.$refs.sectionRef)
      }
    },

    initMetricsObserver() {
      this.metricsObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !this.metricsAnimated) {
            this.metricsAnimated = true
            this.animateValue('uptime', 0, 99.99, 2000)
            this.animateValue('deliveryTime', 0, 2, 1400)
            this.animateValue('tps', 0, 1000, 2200)
            this.metricsObserver.disconnect()
          }
        },
        { threshold: 0.4 },
      )
      if (this.$refs.metricsCard) {
        this.metricsObserver.observe(this.$refs.metricsCard)
      }
    },

    animateValue(key, start, end, duration) {
      const startTime = performance.now()
      const easeOutExpo = (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1)
        this[key] = start + (end - start) * easeOutExpo(progress)
        if (progress < 1) {
          requestAnimationFrame(tick)
        } else {
          this[key] = end
        }
      }
      requestAnimationFrame(tick)
    },
  },
}
</script>

<style scoped>
/* ── Bento card baseline ── */
.bento-card {
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.03);
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.32s ease,
    border-color 0.32s ease;
}

.bento-card:hover {
  transform: translateY(-4px);
  box-shadow:
    0 20px 48px -8px rgba(0, 0, 0, 0.08),
    0 0 0 1px rgba(52, 211, 153, 0.18),
    0 0 32px -4px rgba(52, 211, 153, 0.12);
  border-color: rgba(52, 211, 153, 0.28) !important;
}

/* ── Glowing inset border ── */
.glow-border {
  background: linear-gradient(135deg, rgba(52, 211, 153, 0.06) 0%, rgba(16, 185, 129, 0.02) 100%);
  box-shadow: inset 0 0 0 1px rgba(52, 211, 153, 0.3);
}

/* ── Entrance animation ── */
.card-entrance {
  opacity: 0;
  transform: translateY(32px);
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.card-entrance.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.card-entrance-delay-1.is-visible { transition-delay: 130ms; }
.card-entrance-delay-2.is-visible { transition-delay: 260ms; }
.card-entrance-delay-3.is-visible { transition-delay: 390ms; }

/* ── Soundwave: scaleY from bottom ── */
.soundwave-bar {
  border-radius: 3px 3px 1px 1px;
}

@keyframes soundwaveScale {
  0%   { transform: scaleY(0.12); opacity: 0.5; }
  100% { transform: scaleY(1);    opacity: 1;   }
}

/* ── Metric numbers ── */
.metric-num {
  background: linear-gradient(135deg, #059669, #10b981);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-feature-settings: "tnum";
}

/* ── Sparkline bars ── */
.sparkline-bar {
  animation: sparklineIn 0.5s ease-out both;
}

@keyframes sparklineIn {
  from { transform: scaleY(0); transform-origin: bottom; }
  to   { transform: scaleY(1); transform-origin: bottom; }
}

/* ── Shield glow pulse ── */
.shield-glow {
  animation: shieldPulse 2.8s ease-out infinite;
}

@keyframes shieldPulse {
  0%   { box-shadow: 0 0 0 0   rgba(52, 211, 153, 0.40); }
  60%  { box-shadow: 0 0 0 10px rgba(52, 211, 153, 0.00); }
  100% { box-shadow: 0 0 0 0   rgba(52, 211, 153, 0.00); }
}
</style>
