import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // CSS 및 자산 경로를 상대 경로로 지정
  define: {
    'import.meta.env.VITE_GEMINI_API_KEY': JSON.stringify('AQ.Ab8RN6LxkcqYcxprY0Tm8atRQozpicrU3zRY1liGXVGIycb3CQ'),
  },
});
