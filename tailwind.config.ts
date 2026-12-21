import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { deep:'#003B73', atomy:'#009FE3', night:'#071B35', pearl:'#F5F8FC', gold:'#D4AF37', wa:'#25D366' },
    fontFamily: { sans:['Inter','system-ui','sans-serif'], display:['Poppins','Inter','system-ui','sans-serif'] },
  } },
  plugins: [],
} satisfies Config;
