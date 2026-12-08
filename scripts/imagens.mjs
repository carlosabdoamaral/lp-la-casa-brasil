// Gera versões otimizadas das fotos originais (assets-origem/ig-hd, fora do git)
// em public/img (versionado). Rodar localmente: npm run imagens
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const ORIGEM = 'assets-origem/ig-hd';
const DESTINO = 'public/img';
const LARGURAS = [480, 800, 1200, 1800];

// nome de saída: arquivo de origem
const FOTOS = {
  strogonoff: 'strogonoff.jpg',
  parrilla: 'parrilla-de-la-casa.jpg',
  'parmegiana-salon': 'parmegiana-salao.jpg',
};

await mkdir(DESTINO, { recursive: true });

for (const [nome, arquivo] of Object.entries(FOTOS)) {
  const entrada = `${ORIGEM}/${arquivo}`;
  const { width } = await sharp(entrada).metadata();
  const larguras = LARGURAS.filter((l) => l <= width);
  if (width < 1800 && width > larguras.at(-1)) larguras.push(width);
  for (const w of larguras) {
    const base = sharp(entrada).rotate().resize({ width: w });
    await base.clone().avif({ quality: 52, effort: 6 }).toFile(`${DESTINO}/${nome}-${w}.avif`);
    await base.clone().webp({ quality: 74 }).toFile(`${DESTINO}/${nome}-${w}.webp`);
  }
  console.log('ok', nome);
}

// Imagem de compartilhamento (Open Graph) 1200x630 a partir do strogonoff
await sharp(`${ORIGEM}/strogonoff.jpg`)
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile('public/og-image.jpg');
console.log('ok og-image');
