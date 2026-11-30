import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const products = JSON.parse(await readFile(path.join(root, 'src/data/products.json'), 'utf8'));
const categories = JSON.parse(await readFile(path.join(root, 'src/data/categories.json'), 'utf8'));
const stripHtml = value => (value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const wait = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

async function findCandidates(asset) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: asset.query,
    gsrnamespace: '6',
    gsrlimit: '18',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata|mime',
    iiurlwidth: '900',
    format: 'json'
  });
  let data;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
      headers: { 'User-Agent': 'EvergreenNurseryImageAudit/1.0 (local development)' }
    });
    if (response.ok) {
      data = await response.json();
      break;
    }
    if (response.status !== 429 || attempt === 4) {
      throw new Error(`Commons search failed (${response.status}) for ${asset.id}`);
    }
    const retryAfter = Number(response.headers.get('retry-after')) || (5 * (attempt + 1));
    await wait(retryAfter * 1000);
  }
  const pages = Object.values(data?.query?.pages || {});
  return {
    id: asset.id,
    label: asset.label,
    query: asset.query,
    candidates: pages.flatMap(page => {
      const info = page.imageinfo?.[0];
      const meta = info?.extmetadata || {};
      if (!info?.thumburl || !/\.(jpe?g|png|webp)$/i.test(page.title)) return [];
      return [{
        title: page.title,
        thumbnail: info.thumburl,
        source: info.descriptionurl,
        width: info.thumbwidth,
        height: info.thumbheight,
        license: meta.LicenseShortName?.value || 'Unknown',
        licenseUrl: meta.LicenseUrl?.value || '',
        artist: stripHtml(meta.Artist?.value || meta.Credit?.value),
        description: stripHtml(meta.ImageDescription?.value || meta.ObjectName?.value)
      }];
    }).slice(0, 6)
  };
}

const assets = [
  ...products.map(product => ({
    id: product.id,
    label: `${product.name} — ${product.variety}`,
    query: product.category === 'garden'
      ? ({
          'Plastic Pot': 'plastic nursery pot',
          'Clay Pot': 'clay plant pot',
          Vermicompost: 'vermicompost compost',
          Cocopeat: 'cocopeat coir block',
          'Potting Mix': 'potting soil mix',
          'Gardening Tools': 'gardening hand tools'
        }[product.name] || product.name)
      : product.category === 'fruit'
        ? (product.scientificName === 'Manilkara zapota' ? product.scientificName : `${product.name} sapling`)
        : `${product.scientificName || product.name} plant`
  })),
  ...categories.map(category => ({
    id: `category-${category.id}`,
    label: `${category.name} category`,
    query: category.id === 'garden'
      ? 'garden pots tools compost'
      : ({
          fruit: 'fruit tree saplings',
          flowering: 'flowering plants',
          indoor: 'indoor houseplants',
          outdoor: 'outdoor nursery plants',
          medicinal: 'medicinal plants',
          trees: 'tree saplings',
          bonsai: 'bonsai plants'
        }[category.id] || category.name)
  })),
  { id: 'hero-nursery', label: 'Homepage nursery hero', query: 'Indian nursery shade house plants' },
  { id: 'hero-packing', label: 'Homepage plant packing', query: 'nursery plants packing shipment' },
  { id: 'hero-garden', label: 'Homepage garden plants', query: 'garden plants pots nursery' },
  { id: 'hero-wholesale', label: 'Homepage wholesale plants', query: 'wholesale plant nursery saplings' },
  { id: 'bulk-nursery', label: 'Bulk order nursery', query: 'Indian plant nursery saplings grow bags' },
  { id: 'about-nursery', label: 'About nursery', query: 'Indian nursery workers plants' },
  { id: 'about-hero', label: 'About page nursery', query: 'India nursery shade net house' },
  { id: 'gallery-propagation', label: 'Gallery propagation', query: 'plant grafting nursery' },
  { id: 'gallery-growbags', label: 'Gallery grow bags', query: 'saplings black nursery bags' },
  { id: 'gallery-shadenet', label: 'Gallery shade house', query: 'nursery shade house India' },
  { id: 'gallery-fruit', label: 'Gallery fruit plants', query: 'fruit tree saplings nursery' },
  { id: 'gallery-flowering', label: 'Gallery flowering plants', query: 'flowering plants nursery pots' },
  { id: 'gallery-workers', label: 'Gallery nursery workers', query: 'nursery workers watering plants India' },
  { id: 'gallery-shipping', label: 'Gallery plant shipping', query: 'nursery plants packing transportation' },
  { id: 'gallery-seedlings', label: 'Gallery seedling trays', query: 'nursery seedling trays plants' },
  { id: 'gallery-rows', label: 'Gallery nursery rows', query: 'commercial plant nursery rows' }
];

const candidates = [];
for (const asset of assets) {
  candidates.push(await findCandidates(asset));
  if (candidates.length % 4 === 0) {
    await writeFile(path.join(root, 'tools/commons-candidates.json'), JSON.stringify(candidates, null, 2));
  }
  await wait(1200);
}

await writeFile(path.join(root, 'tools/commons-candidates.json'), JSON.stringify(candidates, null, 2));
for (const item of candidates) {
  console.log(`${item.id} ${item.label}: ${item.candidates.length} candidates`);
  for (const candidate of item.candidates.slice(0, 2)) {
    console.log(`  ${candidate.title} | ${candidate.license} | ${candidate.description.slice(0, 100)} | ${candidate.thumbnail}`);
  }
}
