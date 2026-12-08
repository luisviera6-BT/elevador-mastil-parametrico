// Los navegadores permiten scripts clásicos locales al abrir index.html con doble clic.
// Este paquete reproduce los módulos ES del sitio servido, incluido el exportador GLB.
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
await build({
  absWorkingDir: root,
  entryPoints: ['src/main.js'],
  outfile: 'src/offline/mastil.js',
  alias: {
    three: './src/vendor/three.module.js',
    'three/addons': './src/vendor/addons',
  },
  bundle: true,
  format: 'iife',
  target: ['es2022'],
  minify: true,
  legalComments: 'inline',
  banner: { js: '/* Generado con npm run build:file para file://. Fuentes editables en src/. */' },
});
