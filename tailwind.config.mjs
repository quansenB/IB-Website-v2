import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope Variable', 'Manrope', 'sans-serif'],
      },
      colors: {
        primary: '#2563EB',
        'primary-hover': '#1D4ED8',
        cta: '#F59E0B',
        'cta-hover': '#D97706',
        bg: '#FAFBFC',
        surface: '#FFFFFF',
        'surface-alt': '#F1F4F8',
        text: '#111827',
        'text-muted': '#6B7280',
        border: '#E5E7EB',
        'border-subtle': '#F3F4F6',
        success: '#10B981',
        error: '#EF4444',
        warning: '#F59E0B',
      },
      maxWidth: {
        content: '1120px',
      },
      boxShadow: {
        cta: '0 2px 8px rgba(245,158,11,0.25)',
      },
      borderWidth: {
        1.5: '1.5px',
      },
      ringWidth: {
        3: '3px',
      },
    },
  },
  plugins: [typography],
};
