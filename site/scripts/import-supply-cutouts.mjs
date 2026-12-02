import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { dirname, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const sha256 = buffer => createHash('sha256').update(buffer).digest('hex');
const exists = path => access(path).then(() => true, () => false);
export const CUTOUT_CREDIT = 'Background removed with Adobe Photoshop; original photographer and license unchanged.';

export async function transparencyStats(buffer) {
  const metadata = await sharp(buffer).metadata();
  if (!metadata.hasAlpha) return { hasAlpha: false };
  const { data, info } = await sharp(buffer).extractChannel('alpha').raw().toBuffer({ resolveWithObject: true });
  let transparentPixels = 0;
  let opaquePixels = 0;
  let partialPixels = 0;
  let alphaMin = 255;
  let alphaMax = 0;
  for (const alpha of data) {
    alphaMin = Math.min(alphaMin, alpha);
    alphaMax = Math.max(alphaMax, alpha);
    if (alpha === 0) transparentPixels++;
    else if (alpha === 255) opaquePixels++;
    else partialPixels++;
  }
  const totalPixels = info.width * info.height;
  return {
    hasAlpha: true, alphaMin, alphaMax, totalPixels,
    transparentPixels, opaquePixels, partialPixels,
    transparentFraction: transparentPixels / totalPixels,
    partialFraction: partialPixels / totalPixels,
  };
}

async function downloadPNG(url, name) {
  if (new URL(url).protocol !== 'https:') throw new Error(`Cutout download must use HTTPS: ${name}`);
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (!response.ok) {
        const error = new Error(`Adobe cutout HTTP ${response.status}: ${name}`);
        error.retry = response.status === 408 || response.status === 429 || response.status >= 500;
        throw error;
      }
      if (new URL(response.url).protocol !== 'https:') throw new Error(`Cutout redirected outside HTTPS: ${name}`);
      const buffer = Buffer.from(await response.arrayBuffer());
      if (!buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
        throw new Error(`Adobe cutout is not a PNG: ${name}`);
      }
      return buffer;
    } catch (error) {
      const retry = error.retry ?? ['TimeoutError', 'AbortError', 'TypeError'].includes(error.name);
      if (!retry || attempt === 1) throw error;
    }
  }
}

/** Adobe already removed backgrounds. This step downloads and format-encodes only. */
export async function importSupplyCutouts({
  variant = 'full',
  metadataPath,
  publication = resolve(projectRoot, 'supply-chain'),
  reviewDirectory,
} = {}) {
  if (!['full', 'thumbnail'].includes(variant)) throw new Error(`Unknown cutout variant: ${variant}`);
  const thumbnail = variant === 'thumbnail';
  metadataPath ??= resolve(projectRoot, `.qa/reference-expansion/${thumbnail ? 'adobe-cutout-previews' : 'adobe-cutouts'}.json`);
  reviewDirectory ??= resolve(projectRoot, `.qa/reference-expansion/${thumbnail ? 'adobe-cutout-preview-pngs' : 'adobe-cutout-pngs'}`);
  const outputs = JSON.parse(await readFile(metadataPath, 'utf8'));
  const manifestPath = resolve(publication, 'assets/materials/manifest.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  const images = new Map(manifest.materials.flatMap(material => material.images).map(image => [image.id, image]));
  await mkdir(reviewDirectory, { recursive: true });
  await mkdir(resolve(publication, 'assets/materials/cutouts'), { recursive: true });
  const result = [];
  const completed = new Set();
  // Limit transfers to three so the asset host and browser work remain responsive.
  for (let start = 0; start < outputs.length; start += 3) {
    const batch = await Promise.all(outputs.slice(start, start + 3).map(async output => {
      const id = basename(output.name).replace(/\.(jpe?g|png|webp)$/i, '');
      const image = images.get(id);
      if (!image || !output.success) throw new Error(`Unmatched or failed Adobe output: ${output.name}`);
      if (completed.has(id)) throw new Error(`Duplicate Adobe output: ${id}`);
      completed.add(id);
      const reviewPath = resolve(reviewDirectory, `${id}.png`);
      const png = await exists(reviewPath) ? await readFile(reviewPath) : await downloadPNG(output.outputUrl, output.name);
      const metadata = await sharp(png).metadata();
      if (metadata.format !== 'png') throw new Error(`Expected PNG for ${id}`);
      if (metadata.width !== output.metadata.output_width || metadata.height !== output.metadata.output_height) {
        throw new Error(`Adobe dimensions changed for ${id}`);
      }
      const transparency = await transparencyStats(png);
      if (!transparency.hasAlpha || !transparency.transparentPixels || !transparency.opaquePixels) {
        throw new Error(`Cutout lacks a transparent background or opaque subject: ${id}`);
      }
      await writeFile(reviewPath, png);
      // No resize, crop, masking or generated drawing. Full images stay lossless;
      // Adobe-sized overview images use standard quality-90 WebP with lossless alpha.
      const webp = await sharp(png).webp(thumbnail
        ? { quality: 90, alphaQuality: 100, effort: 6 }
        : { lossless: true, effort: 6 }).toBuffer();
      const webpStats = await transparencyStats(webp);
      if (JSON.stringify(webpStats) !== JSON.stringify(transparency)) {
        throw new Error(`WebP alpha statistics differ from Adobe PNG: ${id}`);
      }
      const digest = sha256(webp);
      const url = `assets/materials/cutouts/${id}-${digest.slice(0, 12)}${thumbnail ? '-preview' : ''}.webp`;
      await writeFile(resolve(publication, url), webp);
      Object.assign(image, thumbnail ? {
        cutoutThumbnailUrl: url, cutoutThumbnailWidth: metadata.width, cutoutThumbnailHeight: metadata.height,
        cutoutThumbnailBytes: webp.length, cutoutThumbnailSha256: digest, cutoutThumbnailSourceSha256: sha256(png),
        cutoutThumbnailHasAlpha: true, cutoutThumbnailTransparency: transparency,
        cutoutThumbnailCredit: 'Resized with Adobe Photoshop; original photographer and license unchanged.',
        cutoutThumbnailEncoding: 'WebP quality 90, alpha quality 100; Adobe-resized PNG dimensions and alpha preserved.',
      } : {
        cutoutUrl: url, cutoutWidth: metadata.width, cutoutHeight: metadata.height,
        cutoutBytes: webp.length, cutoutSha256: digest, cutoutSourceSha256: sha256(png),
        cutoutCredit: CUTOUT_CREDIT, cutoutLicense: image.license,
        cutoutHasAlpha: true, cutoutTransparency: transparency,
        cutoutEncoding: 'Lossless WebP; original Adobe PNG dimensions and alpha preserved.',
      });
      return { id, url, width: metadata.width, height: metadata.height, bytes: webp.length, pngBytes: png.length, transparency };
    }));
    result.push(...batch);
  }
  if (completed.size !== images.size) throw new Error(`Expected ${images.size} cutouts, received ${completed.size}`);
  // Asset builds may run during the download batch. Merge only cutout metadata
  // into the latest manifest so original/standard derivative records survive.
  const freshManifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  for (const material of freshManifest.materials) for (const image of material.images) {
    const imported = images.get(image.id);
    const prefix = thumbnail ? 'cutoutThumbnail' : 'cutout';
    Object.assign(image, Object.fromEntries(Object.entries(imported).filter(([key]) => key.startsWith(prefix))));
  }
  freshManifest.credits = freshManifest.credits.map(credit => {
    const image = images.get(credit.id);
    return {
      ...credit, cutoutUrl: image.cutoutUrl, cutoutCredit: image.cutoutCredit, cutoutLicense: image.license,
      ...(image.cutoutThumbnailUrl ? { cutoutThumbnailUrl: image.cutoutThumbnailUrl, cutoutThumbnailCredit: image.cutoutThumbnailCredit } : {}),
    };
  });
  await writeFile(manifestPath, JSON.stringify(freshManifest) + '\n');
  await writeFile(resolve(publication, 'assets/materials/ATTRIBUTION.txt'), freshManifest.credits.map(credit => [
    credit.title, credit.credit, credit.sourceUrl, credit.licenseUrl,
    `Original: ${credit.originalUrl}`, credit.changes,
    `Cutout: ${credit.cutoutUrl}`, credit.cutoutCredit,
    ...(credit.cutoutThumbnailUrl ? [`Cutout preview: ${credit.cutoutThumbnailUrl}`, credit.cutoutThumbnailCredit] : []),
  ].filter(Boolean).join('\n')).join('\n\n') + '\n');
  // Deliberately exclude transient Adobe URLs and request tokens from both outputs.
  await writeFile(resolve(reviewDirectory, 'verification.json'), JSON.stringify(result, null, 2) + '\n');
  return result;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = await importSupplyCutouts({ variant: process.argv.includes('--previews') ? 'thumbnail' : 'full' });
  console.log(`Imported ${result.length} Adobe cutouts: ${result.reduce((sum, image) => sum + image.bytes, 0)} WebP bytes, alpha and dimensions preserved.`);
}
