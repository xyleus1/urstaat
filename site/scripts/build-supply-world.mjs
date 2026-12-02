import { readFile, writeFile, mkdir, copyFile, access } from 'node:fs/promises';
import { dirname, resolve, relative, extname, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { buildWorldEvidence, selectMaterialAssets } from '../supply-world-data.mjs';

const execFileAsync = promisify(execFile);
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const sha256 = buffer => createHash('sha256').update(buffer).digest('hex');
const exists = async path => access(path).then(() => true, () => false);
const readJSON = async path => JSON.parse(await readFile(path, 'utf8'));

const SNAPSHOT_SCRIPT = `
import json, sqlite3, sys
from pathlib import Path
connection = sqlite3.connect(Path(sys.argv[1]).resolve().as_uri() + '?mode=ro', uri=True)
connection.execute('PRAGMA query_only=ON')
connection.row_factory = sqlite3.Row
tables = ['company','facility','source','ownership','observation','denominator','allocation','observation_region']
print(json.dumps({table:[dict(row) for row in connection.execute('SELECT * FROM ' + table)] for table in tables}, ensure_ascii=True))
connection.close()
`;

export async function readResearchSnapshot(databasePath) {
  const { stdout } = await execFileAsync('python', ['-c', SNAPSHOT_SCRIPT, databasePath], {
    maxBuffer: 8 * 1024 * 1024, windowsHide: true,
  });
  return JSON.parse(stdout);
}

function pathInside(root, filename) {
  const path = resolve(root, filename);
  const rel = relative(root, path);
  if (rel.startsWith('..') || isAbsolute(rel)) throw new Error(`Asset path leaves publication workspace: ${filename}`);
  return path;
}

/** Copy original licensed photographs; Sharp only resizes and re-encodes derivatives. */
export async function writeMaterialAssets({
  atlas, publication = resolve(projectRoot, 'supply-chain'),
  assetAuditPath = resolve(projectRoot, '.qa/reference-expansion/assets.json'),
} = {}) {
  const directory = resolve(publication, 'assets/materials');
  const manifestPath = resolve(directory, 'manifest.json');
  const previous = await exists(manifestPath) ? await readJSON(manifestPath) : null;
  const previousImages = new Map(previous?.materials.flatMap(material => material.images).map(image => [image.id, image]) ?? []);
  const audited = await exists(assetAuditPath)
    ? selectMaterialAssets(atlas, await readJSON(assetAuditPath))
    : previous?.materials;
  if (!audited) throw new Error('Material asset audit or published manifest is required to rebuild licensed specimens.');
  await mkdir(resolve(directory, 'originals'), { recursive: true });
  const materials = [];
  for (const material of atlas.materials) {
    const selection = audited.find(item => item.id === material.id);
    if (!selection?.images.length) throw new Error(`Missing specimen selection: ${material.id}`);
    const images = [];
    for (const specimen of selection.images) {
      if (!/^[a-z0-9-]+$/.test(specimen.id)) throw new Error(`Invalid asset identifier: ${specimen.id}`);
      const existing = previousImages.get(specimen.id);
      const reviewPath = specimen.reviewOriginalPath
        ? pathInside(projectRoot, specimen.reviewOriginalPath) : null;
      const originalPath = reviewPath && await exists(reviewPath)
        ? reviewPath
        : pathInside(publication, specimen.originalUrl ?? existing?.originalUrl ?? 'missing-original');
      const original = await readFile(originalPath);
      const originalHash = sha256(original);
      if (specimen.sha256 && originalHash !== specimen.sha256) throw new Error(`Original checksum mismatch: ${specimen.id}`);
      const metadata = await sharp(original).metadata();
      const suffix = originalHash.slice(0, 12);
      const extension = extname(originalPath).toLowerCase();
      if (!['.jpg', '.jpeg', '.png', '.webp'].includes(extension)) throw new Error(`Unsupported specimen format: ${extension}`);
      const originalUrl = `assets/materials/originals/${specimen.id}-${suffix}${extension}`;
      const originalTarget = pathInside(publication, originalUrl);
      if (resolve(originalPath) !== originalTarget) await copyFile(originalPath, originalTarget);
      const full = await sharp(original).resize({ width: 1024, height: 1024, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 88, effort: 5 }).toBuffer({ resolveWithObject: true });
      const thumbnail = await sharp(original).resize({ width: 384, height: 384, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 84, effort: 5 }).toBuffer({ resolveWithObject: true });
      const url = `assets/materials/${specimen.id}-${sha256(full.data).slice(0, 12)}.webp`;
      const thumbnailUrl = `assets/materials/${specimen.id}-${sha256(thumbnail.data).slice(0, 12)}-384.webp`;
      await writeFile(pathInside(publication, url), full.data);
      await writeFile(pathInside(publication, thumbnailUrl), thumbnail.data);
      images.push({
        ...existing,
        id: specimen.id, title: specimen.title, creator: specimen.creator,
        url, originalUrl, thumbnailUrl,
        width: full.info.width, height: full.info.height,
        thumbnailWidth: thumbnail.info.width, thumbnailHeight: thumbnail.info.height,
        originalWidth: metadata.width, originalHeight: metadata.height,
        bytes: full.data.length, thumbnailBytes: thumbnail.data.length, originalBytes: original.length,
        sha256: originalHash, derivativeSha256: sha256(full.data),
        credit: specimen.credit, sourceUrl: specimen.sourceUrl,
        downloadUrl: specimen.downloadUrl, sourceCredit: specimen.sourceCredit ?? null,
        license: specimen.license, licenseUrl: specimen.licenseUrl,
        physicalState: specimen.physicalState, useLimit: specimen.useLimit,
        changes: 'Original copied unchanged. WebP derivatives resized proportionally without cropping or upscaling.',
      });
    }
    materials.push({ id: material.id, name: material.name, images });
  }
  const credits = materials.flatMap(material => material.images.map(image => ({
    id: image.id, materialId: material.id, title: image.title, creator: image.creator,
    credit: image.credit, sourceUrl: image.sourceUrl, originalUrl: image.originalUrl,
    license: image.license, licenseUrl: image.licenseUrl, changes: image.changes,
    ...(image.cutoutUrl ? { cutoutUrl: image.cutoutUrl, cutoutCredit: image.cutoutCredit, cutoutLicense: image.cutoutLicense } : {}),
    ...(image.cutoutThumbnailUrl ? { cutoutThumbnailUrl: image.cutoutThumbnailUrl, cutoutThumbnailCredit: image.cutoutThumbnailCredit } : {}),
  })));
  const manifest = { version: 1, materials, credits };
  await writeFile(manifestPath, JSON.stringify(manifest) + '\n');
  await writeFile(resolve(directory, 'ATTRIBUTION.txt'), credits.map(credit => [
    credit.title, credit.credit, credit.sourceUrl, credit.licenseUrl,
    `Original: ${credit.originalUrl}`, credit.changes,
    ...(credit.cutoutUrl ? [`Cutout: ${credit.cutoutUrl}`, credit.cutoutCredit] : []),
    ...(credit.cutoutThumbnailUrl ? [`Cutout preview: ${credit.cutoutThumbnailUrl}`, credit.cutoutThumbnailCredit] : []),
  ].filter(Boolean).join('\n')).join('\n\n') + '\n');
  return manifest;
}

export async function writeSupplyWorld({
  publication = resolve(projectRoot, 'supply-chain'),
  databasePath = process.env.SUPPLY_PRODUCTION_DATABASE
    ?? resolve(process.env.LOCALAPPDATA ?? resolve(projectRoot, '../AppData/Local'), 'Urstaat/materials/production.sqlite3'),
  snapshot, assetAuditPath,
} = {}) {
  const atlasText = await readFile(resolve(publication, 'data/atlas.json'), 'utf8');
  const atlas = JSON.parse(atlasText);
  const evidencePath = resolve(publication, 'data/world-materials.json');
  let research = snapshot;
  if (!research && await exists(databasePath)) research = await readResearchSnapshot(databasePath);
  // Published evidence makes builds portable without the research workstation DB.
  if (!research && await exists(evidencePath)) research = await readJSON(evidencePath);
  if (!research) throw new Error('Read-only production database or published world evidence is required.');
  const assets = await writeMaterialAssets({ atlas, publication, assetAuditPath });
  const evidence = buildWorldEvidence(atlas, research);
  evidence.assetManifestUrl = 'assets/materials/manifest.json';
  evidence.sourceVersion = sha256(atlasText + JSON.stringify({
    observations: evidence.observations, ownership: evidence.ownership,
    denominators: evidence.denominators, allocations: evidence.allocations,
  })).slice(0, 12);
  await writeFile(evidencePath, JSON.stringify(evidence) + '\n');
  return { assets, evidence };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { assets, evidence } = await writeSupplyWorld();
  console.log(`Built material world: ${assets.materials.length} materials, ${assets.credits.length} licensed images, ${evidence.observations.length} observations, ${evidence.ownership.length} ownership records.`);
}
