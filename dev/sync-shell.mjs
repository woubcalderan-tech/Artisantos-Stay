import { readFile, writeFile } from 'node:fs/promises';

const website = new URL('../website/', import.meta.url);
const home = await readFile(new URL('index.html', website), 'utf8');
const bannerMarker = '<!-- Dedicated footer banner -->';
const footerBanner = (await readFile(new URL('footer-banner.html', import.meta.url), 'utf8')).trim();
const destinations = ['residence', 'resort', 'attractions', 'dining', 'reviews', 'contact', 'book'];

for (const route of destinations) {
  const file = new URL(route + '/index.html', website);
  const previous = await readFile(file, 'utf8');
  let page = previous;

  for (const part of ['header', 'footer']) {
    const bounds = new RegExp('<!-- Shared ' + part + ' -->[\\s\\S]*?<!-- End shared ' + part + ' -->');
    const source = home.match(bounds)?.[0];
    if (!source || !bounds.test(page)) throw new Error('Missing shared ' + part + ' markers for ' + route);
    if (part === 'footer' && !source.includes(bannerMarker)) throw new Error('Missing dedicated footer banner marker');
    const shell = part === 'footer' ? source.replace(bannerMarker, () => footerBanner) : source;
    const nested = shell.replace(/ aria-current="page"/g, '')
      .replace(/\b(href|src)="\.\//g, '$1="../')
      .replace(/\bsrcset="([^"]*)"/g, (_, candidates) =>
        'srcset="' + candidates.replace(/(^|,\s*)\.\//g, '$1../') + '"')
      .replace('href="../' + route + '/"', 'href="../' + route + '/" aria-current="page"');
    page = page.replace(bounds, () => nested);
  }

  if (page !== previous) await writeFile(file, page);
}
