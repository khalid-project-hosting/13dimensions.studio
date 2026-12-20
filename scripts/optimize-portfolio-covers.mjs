import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const sourceRoot = path.resolve('public/portfolio-covers');
const outputRoot = path.resolve('public/optimized-covers');
const previews = {};

async function optimizeDirectory(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await optimizeDirectory(source);
      continue;
    }
    if (!entry.isFile() || !/\.png$/i.test(entry.name)) continue;

    const relative = path.relative(sourceRoot, source).replaceAll('\\', '/');
    const stem = relative.replace(/\.png$/i, '');
    const destination = path.join(outputRoot, path.dirname(stem));
    await mkdir(destination, { recursive: true });
    const variants = {};
    for (const width of [640, 1280]) {
      const url = `/optimized-covers/${stem}-${width}.webp`;
      await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 79 }).toFile(path.join(outputRoot, `${stem}-${width}.webp`));
      variants[width] = url;
    }
    const thumbnail = await sharp(source).resize({ width: 24 }).webp({ quality: 45 }).toBuffer();
    previews[`/portfolio-covers/${relative}`] = {
      small: variants[640],
      large: variants[1280],
      preview: `data:image/webp;base64,${thumbnail.toString('base64')}`,
    };
  }
}

await optimizeDirectory(sourceRoot);
await writeFile('src/data/project-cover-previews.json', `${JSON.stringify(previews, null, 2)}\n`);
console.log(`Optimized ${Object.keys(previews).length} project covers.`);
