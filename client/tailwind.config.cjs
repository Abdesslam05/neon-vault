module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        liquid: {
          black: '#101011',
          metal: '#9c9c9c',
          soft: '#d3d3d3',
          highlight: '#ffffff',
        },
        surface: '#101011',
        panel: '#141416',
      },
      boxShadow: {
        'inner-soft': 'inset 0 1px 0 rgba(255,255,255,0.05)',
        'liquid-outer': '0 18px 60px rgba(0,0,0,0.45)',
        'liquid-btn': '8px 8px 18px rgba(0,0,0,0.35), -6px -6px 14px rgba(255,255,255,0.06)',
        'liquid-btn-pressed': 'inset 6px 6px 12px rgba(0,0,0,0.55), inset -6px -6px 12px rgba(255,255,255,0.05)',
      },
      borderRadius: {
        xl2: '24px',
        xl3: '32px',
      },
    },
  },
  plugins: [],
};
