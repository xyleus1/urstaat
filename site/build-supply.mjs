import { build } from 'esbuild';
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { baseMapMarkup, escapeMarkup, createMapProjection, normalizeMapSites, shareRadius } from './supply-map.js';
import { writeSupplyNetwork } from './scripts/build-supply-network.mjs';
import { writeSupplyWorld } from './scripts/build-supply-world.mjs';
import { writeSupplySankey } from './scripts/build-supply-sankey.mjs';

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

export function staticNetworkMarkup(network) {
  const entities = network.nodes.filter(node => node.type !== 'family');
  return `<ul class="network-records">${entities.map(node => {
    const detail = node.type === 'company' ? node.detailUrls?.[0] : './data/atlas.json';
    return `<li><a href="${escapeMarkup(detail ?? './data/atlas.json')}" data-entity="${escapeMarkup(node.id)}">${escapeMarkup(node.label)}</a></li>`;
  }).join('\n')}</ul>`;
}

async function packageLicense(name) {
  const packageRoot = join(site, 'node_modules', name);
  const metadata = JSON.parse(await readFile(join(packageRoot, 'package.json'), 'utf8'));
  const entries = await readdir(packageRoot, { withFileTypes: true });
  const licenseFiles = entries.filter(entry => entry.isFile() && /^(license|licence|copying)(?:[._-].*)?$/i.test(entry.name));
  if (!licenseFiles.length) throw new Error(`Missing license text for ${name}`);
  const notices = entries.filter(entry => entry.isFile() && /^notice(?:[._-].*)?$/i.test(entry.name));
  const texts = await Promise.all([...licenseFiles, ...notices].map(async entry =>
    (await readFile(join(packageRoot, entry.name), 'utf8')).replaceAll('\r\n', '\n')));
  return `${name} ${metadata.version}\n${texts.join('\n\n')}`;
}

export async function buildSupply() {
  await mkdir(assets, { recursive: true });
  const network = await writeSupplyNetwork();
  await writeSupplyWorld();
  await writeSupplySankey();
  const [template, atlasSource, networkSource, worldSource, materialsSource, evidenceSource, sankeySource] = await Promise.all([
    readFile(join(publication, 'index.template.html'), 'utf8'),
    readFile(join(publication, 'data/atlas.json'), 'utf8'),
    readFile(join(publication, 'data/network.json'), 'utf8'),
    readFile(join(publication, 'data/world.json'), 'utf8'),
    readFile(join(publication, 'assets/materials/manifest.json'), 'utf8'),
    readFile(join(publication, 'data/world-materials.json'), 'utf8'),
    readFile(join(publication, 'data/sankey.json'), 'utf8'),
  ]);
  const dataVersion = hash(atlasSource + '\n' + networkSource + '\n' + materialsSource + '\n' + evidenceSource + '\n' + sankeySource);
  const result = await build({
    absWorkingDir: site,
    entryPoints: ['supply-chain.js'],
    bundle: true, splitting: true, write: false, metafile: true,
    define: { __ATLAS_DATA_VERSION__: JSON.stringify(dataVersion) },
    format: 'esm', platform: 'browser', target: ['es2020'], minify: true,
    outdir: assets, entryNames: 'network-[hash]', chunkNames: 'network-chunk-[hash]',
    assetNames: 'network-asset-[hash]', legalComments: 'none',
    external: ['../fonts/*'],
    loader: { '.woff': 'file', '.woff2': 'file', '.svg': 'file', '.png': 'file' },
  });
  const outputs = Object.entries(result.metafile.outputs);
  const entry = outputs.find(([name, info]) => name.endsWith('.js') && info.entryPoint?.replaceAll('\\', '/') === 'supply-chain.js');
  if (!entry) throw new Error('The network build did not produce its JavaScript entry.');
  const [entryPath, entryMetadata] = entry;
  const cssPath = entryMetadata.cssBundle;
  if (!cssPath) throw new Error('The network entry must import the page stylesheet.');
  const publicPath = output => './' + relative(publication, resolve(site, output)).replaceAll('\\', '/');
  const scriptPath = publicPath(entryPath);
  const stylePath = publicPath(cssPath);
  const page = template
    .replaceAll('{{ATLAS_SCRIPT}}', scriptPath)
    .replaceAll('{{ATLAS_CSS}}', stylePath)
    .replace(/<!--\s*NETWORK_STATIC_LIST\s*-->/, staticNetworkMarkup(network));
  if (/\{\{ATLAS_(SCRIPT|CSS)\}\}/.test(page)) throw new Error('Unresolved atlas template markers.');

  // Count all synchronous module dependencies, not merely the small entry file.
  // Geography and other dynamic chunks remain separately accounted for.
  const metadataByAbsolutePath = new Map(outputs.map(([name, metadata]) => [resolve(site, name), metadata]));
  const fileByAbsolutePath = new Map(result.outputFiles.map(file => [resolve(file.path), file]));
  const initialJavaScriptPaths = new Set();
  const visitInitial = absolutePath => {
    if (initialJavaScriptPaths.has(absolutePath)) return;
    initialJavaScriptPaths.add(absolutePath);
    const metadata = metadataByAbsolutePath.get(absolutePath);
    for (const dependency of metadata?.imports ?? []) {
      if (dependency.external || dependency.kind === 'dynamic-import') continue;
      const rootRelative = resolve(site, dependency.path);
      const localRelative = resolve(dirname(absolutePath), dependency.path);
      const imported = metadataByAbsolutePath.has(rootRelative) ? rootRelative : localRelative;
      if (metadataByAbsolutePath.has(imported)) visitInitial(imported);
    }
  };
  visitInitial(resolve(site, entryPath));
  const initialJavaScript = [...initialJavaScriptPaths].map(path => fileByAbsolutePath.get(path)).filter(Boolean);
  const jsFiles = result.outputFiles.filter(file => file.path.endsWith('.js'));
  const cssFiles = result.outputFiles.filter(file => file.path.endsWith('.css'));
  const mainCSS = fileByAbsolutePath.get(resolve(site, cssPath));
  const compressed = file => gzipSync(file.contents).byteLength;
  const sum = (files, measure) => files.reduce((total, file) => total + measure(file), 0);

  const runtimePackages = [...new Set(Object.keys(result.metafile.inputs).flatMap(path => {
    const match = path.replaceAll('\\', '/').match(/(?:^|\/)node_modules\/(?:(@[^/]+\/[^/]+)|([^/]+))/);
    return match ? [match[1] ?? match[2]] : [];
  }))].sort();
  // Previously published bundles still use the production chart. Keep their
  // license notices available even though the new cards load no chart code.
  const retained = ['d3-array', 'd3-format', 'd3-scale', 'd3-time', 'd3-time-format', 'echarts', 'tslib', 'zrender', 'leader-line'];
  const packageNames = [...new Set([...runtimePackages, 'd3-hierarchy', 'elkjs', ...retained])].sort();
  const licenses = await Promise.all(packageNames.map(packageLicense));
  const legacyLicenses = await readFile(join(site, 'supply-legacy-LICENSES.txt'), 'utf8');
  const leaderLine = await readFile(join(site, 'node_modules/leader-line/leader-line.min.js'));
  const leaderName = 'leader-line-1.0.8.min.js';
  const mapWorker = await readFile(join(site, 'node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs'));
  const mapWorkerName = 'maplibre-gl-worker-6.20.0.js';
  const files = result.outputFiles.map(file => ({
    path: publicPath(file.path), bytes: file.contents.byteLength, gzipBytes: compressed(file),
    initial: initialJavaScriptPaths.has(resolve(file.path)) || resolve(file.path) === resolve(site, cssPath),
  }));
  const manifest = {
    script: scriptPath, style: stylePath,
    network: './data/network.json', world: './data/world.json', data: './data/atlas.json',
    materials: './assets/materials/manifest.json', evidence: './data/world-materials.json',
    sankey: './data/sankey.json', sankeyBytes: Buffer.byteLength(sankeySource),
    leaderLine: `./assets/${leaderName}`, dataVersion,
    mapWorker: `./assets/${mapWorkerName}`,
    scriptBytes: entryMetadata.bytes,
    initialJavaScriptBytes: sum(initialJavaScript, file => file.contents.byteLength),
    initialJavaScriptGzipBytes: sum(initialJavaScript, compressed),
    networkBytes: Buffer.byteLength(networkSource), networkGzipBytes: gzipSync(networkSource).byteLength,
    initialJavaScriptAndNetworkGzipBytes: sum(initialJavaScript, compressed) + gzipSync(networkSource).byteLength,
    styleBytes: mainCSS?.contents.byteLength ?? 0, styleGzipBytes: mainCSS ? compressed(mainCSS) : 0,
    totalJavaScriptBytes: sum(jsFiles, file => file.contents.byteLength),
    totalStyleBytes: sum(cssFiles, file => file.contents.byteLength),
    dependencies: runtimePackages, buildDependencies: ['d3-hierarchy', 'elkjs'], files,
  };
  // Both established routes use the same immutable bundles and data revision.
  const chapterDirectory = resolve(publication, '../research/part-3');
  await mkdir(chapterDirectory, { recursive: true });
  const chapterPage = page
    .replace('<head>', '<head>\n  <base href="../../supply-chain/">')
    .replace('href="#atlas"', 'href="../research/part-3/#atlas"');
  await Promise.all([
    ...result.outputFiles.map(async file => {
      await mkdir(dirname(file.path), { recursive: true });
      await writeFile(file.path, file.contents);
    }),
    writeFile(join(assets, leaderName), leaderLine),
    writeFile(join(assets, mapWorkerName), mapWorker),
    writeFile(join(assets, 'LICENSES.txt'), `${licenses.join('\n\n----------------\n\n')}\n\n${legacyLicenses}\n\nELK is used unmodified at build time under EPL-2.0.\nNatural Earth country boundaries: public domain.\nhttps://www.naturalearthdata.com/about/terms-of-use/\n`),
    writeFile(join(publication, 'index.html'), page),
    writeFile(join(chapterDirectory, 'index.html'), chapterPage),
    writeFile(join(publication, 'asset-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`),
  ]);
  console.log(`Built ${relative(site, publication)}: ${network.nodes.length} nodes, ${network.edges.length} associations; ${manifest.initialJavaScriptAndNetworkGzipBytes.toLocaleString()} initial JS + network bytes (gzip); ${files.length} split assets; ${Buffer.byteLength(sankeySource).toLocaleString()} bytes of lazy production Sankey data.`);
  return manifest;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await buildSupply();
