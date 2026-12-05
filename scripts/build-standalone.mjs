import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const tmpDir = path.resolve(rootDir, '.standalone-tmp');
const outHtmlPath = path.resolve(rootDir, 'public/qiotaa-presentation.html');

function collectPresentationAssets() {
  const slidesDataPath = path.resolve(rootDir, 'src/data/slidesData.ts');
  const slidesDataSource = fs.readFileSync(slidesDataPath, 'utf8');

  const assetPaths = new Set([
    '/assets/qiotaa-logo.png',
    '/assets/qiotaa-crest.png',
  ]);

  const matches = slidesDataSource.match(/\/src\/assets\/images\/[a-zA-Z0-9_.-]+\.(?:jpg|jpeg|png|webp)/g);
  if (matches) {
    for (const m of matches) {
      assetPaths.add(m);
    }
  }

  const assetMap = {};
  for (const webPath of assetPaths) {
    const diskPath = webPath.startsWith('/assets/')
      ? path.resolve(rootDir, 'public', webPath.slice(1))
      : path.resolve(rootDir, webPath.slice(1));

    if (!fs.existsSync(diskPath)) {
      console.warn(`[standalone] Warning: asset not found on disk: ${diskPath}`);
      continue;
    }

    const ext = path.extname(diskPath).toLowerCase();
    const mime =
      ext === '.png'
        ? 'image/png'
        : ext === '.webp'
          ? 'image/webp'
          : 'image/jpeg';
    const b64 = fs.readFileSync(diskPath).toString('base64');
    assetMap[webPath] = `data:${mime};base64,${b64}`;
  }

  return assetMap;
}

async function run() {
  fs.rmSync(tmpDir, { recursive: true, force: true });

  await build({
    configFile: false,
    root: rootDir,
    logLevel: 'warn',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': rootDir,
      },
    },
    build: {
      outDir: tmpDir,
      emptyOutDir: true,
      cssCodeSplit: false,
      chunkSizeWarningLimit: 25000,
      minify: 'esbuild',
      rollupOptions: {
        input: path.resolve(rootDir, 'src/main.tsx'),
        output: {
          format: 'iife',
          name: 'QiotaaPresentationApp',
          entryFileNames: 'bundle.js',
          assetFileNames: 'bundle.[ext]',
        },
      },
    },
  });

  const files = fs.readdirSync(tmpDir);
  const jsFile = files.find((f) => f.endsWith('.js'));
  const cssFile = files.find((f) => f.endsWith('.css'));

  if (!jsFile) {
    throw new Error('Standalone build failed to emit bundle.js');
  }

  const jsContent = fs
    .readFileSync(path.resolve(tmpDir, jsFile), 'utf8')
    .replace(/<\/script>/gi, '<\\/script>');
  const cssContent = cssFile
    ? fs
        .readFileSync(path.resolve(tmpDir, cssFile), 'utf8')
        .replace(/<\/style>/gi, '<\\/style>')
    : '';

  const assetMap = collectPresentationAssets();

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>QIOTAA — Strategic Investment Proposal to Afreximbank</title>
    <meta name="description" content="Strategic investment presentation for Quantum Institute of Textile and Apparel (QIOTAA) in Maseru, Lesotho, presented to the African Export-Import Bank (Afreximbank)." />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <style>${cssContent}</style>
  </head>
  <body class="bg-[#061022] text-slate-100 antialiased selection:bg-[#C69B3D]/30 selection:text-white">
    <div id="root"></div>
    <script>
      window.__QIOTAA_ASSET_MAP__ = ${JSON.stringify(assetMap)};
      window.__QIOTAA_INITIAL_STATE__ = /*__QIOTAA_INITIAL_STATE_JSON__*/null;
    </script>
    <script>${jsContent}</script>
  </body>
</html>
`;

  fs.mkdirSync(path.dirname(outHtmlPath), { recursive: true });
  fs.writeFileSync(outHtmlPath, html, 'utf8');
  fs.rmSync(tmpDir, { recursive: true, force: true });

  const sizeMb = (Buffer.byteLength(html, 'utf8') / (1024 * 1024)).toFixed(2);
  console.log(`[standalone] Built ${outHtmlPath} (${sizeMb} MB, ${Object.keys(assetMap).length} embedded assets)`);
}

run().catch((err) => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.error(err);
  process.exit(1);
});
