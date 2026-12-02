import { build, transform } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { baseMapMarkup, escapeMarkup, createMapProjection, normalizeMapSites, shareRadius } from './supply-map.js';

const site = dirname(fileURLToPath(import.meta.url));
const publication = resolve(site, '../supply-chain');
const assets = join(publication, 'assets');
const hash = bytes => createHash('sha256').update(bytes).digest('hex').slice(0, 12);

export function staticProducerMarkup(atlas) {
  const material = atlas.materials.find(item => item.id === atlas.defaultMaterialId) ?? atlas.materials[0];
  if (!material) return '';
  return [...material.companies]
    .sort((a, b) => (b.share ?? -1) - (a.share ?? -1) || a.name.localeCompare(b.name))
    .map(company => `<button type="button" class="producer" data-company="${escapeMarkup(company.id)}"><span class="producer-orbit" aria-hidden="true"><svg width="70" height="70" viewBox="0 0 70 70" overflow="visible"><circle cx="35" cy="35" r="${shareRadius(company.share) ?? 4.2}" fill="${company.share == null ? 'none' : 'rgba(240,120,85,.07)'}" stroke="#f07855" stroke-width=".85"/></svg></span><span class="producer-name">${escapeMarkup(company.name)}</span><span class="producer-value">${company.share == null ? '—' : `${(company.share * 100).toLocaleString('en-US', { maximumFractionDigits: 1 })}%`}</span></button>`)
    .join('\n');
}

export function initialMapMarkup(world, atlas, width = 1200, height = 620) {
  const base = baseMapMarkup(world, width, height);
  if (!atlas) return base;
  const material = atlas.materials.find(item => item.id === atlas.defaultMaterialId) ?? atlas.materials[0];
  const facilities = new Map(atlas.facilities.map(facility => [facility.id, facility]));
  const projection = createMapProjection(width, height);
  const sites = normalizeMapSites((material?.companies ?? []).flatMap(company =>
    (company.facilityIds ?? []).map(id => {
      const facility = facilities.get(id);
      if (!facility) return null;
      const measured = company.siteShares?.find(record => record.facilityId === id);
      return { ...facility, id: `${company.id}:${id}`, companyId: company.id, label: company.name, share: measured?.share ?? null };
    }).filter(Boolean)
  ));
  return base + `<g class="atlas-prerender-marks">${sites.map(site => {
    const [x, y] = projection([site.longitude, site.latitude]);
    const radius = shareRadius(site.share) ?? 4.2;
    return `<g transform="translate(${x},${y})"><title>${escapeMarkup(site.label)} — ${escapeMarkup(site.name)}</title><circle r="${radius}" fill="${site.share === null ? 'none' : '#f07855'}" fill-opacity=".07" stroke="#f07855" stroke-width=".85" stroke-opacity=".7"/><circle r="1.7" fill="#d1dbd5"/></g>`;
  }).join('')}</g>`;
}

export async function buildSupply() {
  await mkdir(assets, { recursive: true });
  const [template, cssSource, worldSource, atlasSource] = await Promise.all([
    readFile(join(publication, 'index.template.html'), 'utf8'),
    readFile(join(site, 'supply-chain.css'), 'utf8'),
    readFile(join(publication, 'data/world.json'), 'utf8'),
    readFile(join(publication, 'data/atlas.json'), 'utf8').catch(error => {
      if (error.code === 'ENOENT') return null;
      throw error;
    }),
  ]);
  const result = await build({
    absWorkingDir: site,
    entryPoints: ['supply-chain.js'],
    bundle: true, write: false, metafile: true,
    define: { __ATLAS_DATA_VERSION__: JSON.stringify(hash(atlasSource ?? '')) },
    format: 'esm', platform: 'browser', target: ['es2020'], minify: true,
    legalComments: 'none', outfile: 'atlas.js',
  });
  const javascript = result.outputFiles.find(file => file.path.endsWith('atlas.js'))?.contents;
  if (!javascript) throw new Error('The atlas build did not produce JavaScript.');
  const css = (await transform(cssSource, { loader: 'css', minify: true, target: ['chrome100'], legalComments: 'none' })).code;
  const scriptName = `atlas-${hash(javascript)}.js`;
  const styleName = `atlas-${hash(css)}.css`;
  const atlas = atlasSource ? JSON.parse(atlasSource) : null;
  const svgTag = template.match(/<svg\b[^>]*\bid=["']supply-map["'][^>]*>/i)?.[0];
  const dimensions = svgTag?.match(/viewBox=["']0\s+0\s+([\d.]+)\s+([\d.]+)["']/i);
  const map = initialMapMarkup(JSON.parse(worldSource), atlas, Number(dimensions?.[1] ?? 1200), Number(dimensions?.[2] ?? 620));
  const producers = atlas ? staticProducerMarkup(atlas) : '';
  const page = template
    .replaceAll('{{ATLAS_SCRIPT}}', `./assets/${scriptName}`)
    .replaceAll('{{ATLAS_CSS}}', `./assets/${styleName}`)
    .replace('<!-- ATLAS_BASE_MAP -->', map)
    .replace('<!-- ATLAS_STATIC_PRODUCERS -->', producers);
  if (/\{\{ATLAS_(SCRIPT|CSS)\}\}/.test(page)) throw new Error('Unresolved atlas template markers.');

  const packageNames = [...new Set(Object.keys(result.metafile.inputs).flatMap(path => {
    const match = path.replaceAll('\\', '/').match(/(?:^|\/)node_modules\/(?:(@[^/]+\/[^/]+)|([^/]+))/);
    return match ? [match[1] ?? match[2]] : [];
  }))].sort();
  const licenses = await Promise.all(packageNames.map(async name => {
    const packageRoot = join(site, 'node_modules', name);
    const metadata = JSON.parse(await readFile(join(packageRoot, 'package.json'), 'utf8'));
    for (const filename of ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'license']) {
      try { return `${name} ${metadata.version}\n${await readFile(join(packageRoot, filename), 'utf8')}`; }
      catch (error) { if (error.code !== 'ENOENT') throw error; }
    }
    throw new Error(`Missing license text for ${name}`);
  }));
  const manifest = {
    script: `./assets/${scriptName}`, style: `./assets/${styleName}`,
    world: './data/world.json', data: './data/atlas.json',
    scriptBytes: javascript.byteLength, styleBytes: Buffer.byteLength(css),
    dataVersion: hash(atlasSource ?? ''),
    dependencies: packageNames,
  };
  // Keep the established Part 3 entrance live without a redirect or duplicate assets.
  const chapterDirectory = resolve(publication, '../research/part-3');
  await mkdir(chapterDirectory, { recursive: true });
  const chapterPage = page.replace('<head>', '<head>\n  <base href="../../supply-chain/">');
  await Promise.all([
    writeFile(join(assets, scriptName), javascript),
    writeFile(join(assets, styleName), css),
    writeFile(join(assets, 'LICENSES.txt'), `${licenses.join('\n\n----------------\n\n')}\n\nNatural Earth country boundaries: public domain.\nhttps://www.naturalearthdata.com/about/terms-of-use/\n`),
    writeFile(join(publication, 'index.html'), page),
    writeFile(join(chapterDirectory, 'index.html'), chapterPage),
    writeFile(join(publication, 'asset-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`),
  ]);
  console.log(`Built ${relative(site, publication)}: ${scriptName} (${javascript.byteLength.toLocaleString()} bytes), ${styleName}; ${worldSource.length.toLocaleString()} bytes of local geography.`);
  return manifest;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await buildSupply();
