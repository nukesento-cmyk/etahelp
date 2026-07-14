// src/config/deviceColors.js
export const deviceColors = {
    mobile: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      backgroundAlt: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      text: 'text-white',
      textMuted: 'text-white/70',
      accent: 'from-purple-500 to-pink-500',
      glow: 'shadow-[0_0_30px_rgba(120,80,255,0.3)]',
      card: 'bg-white/10 backdrop-blur-xl border-white/20',
      fab: {
        primary: 'from-purple-500 to-pink-500',
        actions: [
          'from-blue-500 to-cyan-400',
          'from-emerald-500 to-teal-400',
          'from-orange-500 to-yellow-400',
          'from-red-500 to-rose-400',
        ]
      }
    },
    tablet: {
      background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      backgroundAlt: 'linear-gradient(180deg, #2d1b69 0%, #11998e 100%)',
      text: 'text-white',
      textMuted: 'text-gray-300',
      accent: 'from-indigo-500 to-purple-500',
      glow: 'shadow-[0_0_40px_rgba(99,102,241,0.2)]',
      card: 'bg-white/5 backdrop-blur-lg border-white/10',
      fab: {
        primary: 'from-indigo-500 to-purple-500',
        actions: [
          'from-cyan-500 to-blue-500',
          'from-green-500 to-emerald-500',
          'from-yellow-500 to-orange-500',
          'from-pink-500 to-rose-500',
        ]
      }
    },
    desktop: {
      background: 'transparent',
      backgroundAlt: 'bg-gray-900/95 backdrop-blur-xl',
      text: 'text-gray-300',
      textMuted: 'text-gray-500',
      accent: 'from-blue-500 to-indigo-500',
      glow: 'shadow-[0_0_30px_rgba(59,130,246,0.15)]',
      card: 'bg-white/5 hover:bg-white/10 backdrop-blur-sm border-white/10',
      fab: {
        primary: 'from-blue-500 to-indigo-500',
        actions: [
          'from-blue-500 to-cyan-400',
          'from-green-500 to-emerald-400',
          'from-purple-500 to-pink-400',
          'from-amber-500 to-orange-400',
        ]
      }
    }
  };