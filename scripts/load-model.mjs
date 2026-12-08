import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

// Node usa la misma copia local de Three.js que el mapa de importaciones del navegador.
const model = await build({
  absWorkingDir: fileURLToPath(new URL('../', import.meta.url)),
  entryPoints: ['src/model/lift.js'],
  alias: { three: './src/vendor/three.module.js' },
  bundle: true,
  format: 'esm',
  write: false,
});
const moduleURL = 'data:text/javascript;base64,' + Buffer.from(model.outputFiles[0].contents).toString('base64');
export const { buildLift } = await import(moduleURL);
