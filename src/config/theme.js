export const THEME = {
  colors: {
    bgPrimary: '#090D18',
    bgSidebar: '#111A2B',
    bgSurface: '#141F33',
    accentPrimary: '#3B82F6',
    textPrimary: '#F1F5F9',
    textSecondary: '#94A3B8',
    borderDefault: '#253247',
  },
  layout: {
    sidebarWidth: 300,
    mobileBreakpoint: 1024,
  },
  animation: {
    fadeSlide: {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -12 },
      transition: { duration: 0.2, ease: 'easeOut' },
    },
  },
};
