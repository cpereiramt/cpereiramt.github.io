import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const source = fileURLToPath(new URL('../../images/notebook.jpg', import.meta.url));
const dir = new URL('../public/images/', import.meta.url);
await mkdir(dir, { recursive: true });
for (const width of [640, 1200]) {
  await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(fileURLToPath(new URL('notebook-' + width + '.webp', dir)));
}
await copyFile(fileURLToPath(new URL('../../CNAME', import.meta.url)), fileURLToPath(new URL('../public/CNAME', import.meta.url)));
