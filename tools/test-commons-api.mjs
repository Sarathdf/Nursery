const params = new URLSearchParams({
  action: 'query',
  generator: 'search',
  gsrsearch: 'Guava plant sapling',
  gsrnamespace: '6',
  gsrlimit: '2',
  prop: 'imageinfo',
  iiprop: 'url|extmetadata|mime',
  iiurlwidth: '700',
  format: 'json'
});
const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
  headers: { 'User-Agent': 'EvergreenNurseryImageAudit/1.0 (local development)' }
});
console.log(response.status, await response.text());
