import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
 base:'./',
 plugins:[react()],
 build:{
  // O texto do livro (src/data) é grande por natureza e vai em um chunk próprio.
  chunkSizeWarningLimit:700,
  rollupOptions:{output:{manualChunks(id){
   if(id.includes('/src/data/')&&id.endsWith('.json'))return 'dados';
   if(id.includes('node_modules/firebase')||id.includes('node_modules/@firebase'))return 'firebase';
   if(id.includes('node_modules'))return 'vendor';
  }}}
 }
});
