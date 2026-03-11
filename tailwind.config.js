/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tech Green – 主强调色 / 交互色
        primary: {
          DEFAULT: '#00FF9D',
          soft: '#C6FFE8',
          strong: '#00E08A',
          dark: '#059669',
        },
        accent: '#00FF9D',

        // Warm Earth – 温润大地背景
        earth: {
          50: '#FAF7F2',
          100: '#F5EFE4',
          200: '#E9DDC7',
          300: '#D5C3A4',
          400: '#B49B76',
          500: '#8A7353',
          600: '#6C5942',
          700: '#4B3B2B',
          800: '#2F261A',
        },

        // Harmonious Text – 深墨文字体系（避免纯黑）
        // 使用扁平命名，确保 @apply 可稳定识别生成的工具类
        ink: '#132019',
        'ink-soft': '#1E3328',
        'ink-muted': '#4A5A52',
        'ink-subtle': '#77847B',
      },

      boxShadow: {
        soft: '0 18px 45px rgba(15, 23, 42, 0.08)',
        glow: '0 0 22px rgba(0, 255, 157, 0.32)',
        'glow-lg': '0 0 40px rgba(0, 255, 157, 0.45)',
      },

      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },

      backgroundImage: {
        'shell-gradient':
          'radial-gradient(circle at top left, rgba(0,255,157,0.18), transparent 55%), radial-gradient(circle at bottom right, rgba(250, 247, 242, 0.98), #FAF7F2)',
        'orb-green':
          'radial-gradient(circle at center, rgba(0,255,157,0.4), transparent 60%)',
      },

      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'float-slow': 'floatSlow 10s ease-in-out infinite',
        'orb-slow': 'orbSlow 18s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3.2s ease-in-out infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        orbSlow: {
          '0%': { transform: 'translate3d(-10px, 10px, 0) scale(1)' },
          '50%': { transform: 'translate3d(10px, -10px, 0) scale(1.08)' },
          '100%': { transform: 'translate3d(-10px, 10px, 0) scale(1)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.22', boxShadow: '0 0 18px rgba(0,255,157,0.4)' },
          '50%': { opacity: '0.4', boxShadow: '0 0 32px rgba(0,255,157,0.7)' },
        },
      },
    },
  },
  plugins: [],
}
