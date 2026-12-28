import fs from 'node:fs';
import {searchPages} from './src/data/searchPages';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(),{
      name:'sali-search-pages',apply:'build',
      closeBundle(){
        const base='https://sali-digicom.netlify.app/';
        const html=fs.readFileSync('dist/index.html','utf8');
        const urls=[];
        for(const [key,[title,description]] of Object.entries(searchPages)){
          const route=base+(key?key+'/':'');
          const page=html.replace(/<title>.*?<\/title>/,'<title>'+title+' | SALI DigiCom</title>')
            .replace(/<meta\s+name="description"[^>]*>/,'<meta name="description" content="'+description+'"/>')
            .replace('</head>','<link rel="canonical" href="'+route+'"/></head>');
          const output=path.join('dist',key);
          fs.mkdirSync(output,{recursive:true});
          fs.writeFileSync(path.join(output,'index.html'),page);
          urls.push('<url><loc>'+route+'</loc></url>');
        }
        fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>');
      }
    }],
    build: {
      outDir: 'dist',
    },
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      proxy: {
        '/api': 'http://localhost:3003',
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});

