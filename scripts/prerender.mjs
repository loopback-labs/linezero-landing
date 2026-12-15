// Renders the app to static HTML after `vite build`, so crawlers and link previews get the full page
// without running JavaScript. Also writes sitemap.xml and robots.txt.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const { render, headTags, SITE_URL } = await import(pathToFileURL(ssrEntry).href);

const htmlPath = path.join(dist, 'index.html');
let html = await readFile(htmlPath, 'utf8');
for (const marker of ['<!--head-tags-->', '<!--app-html-->']) {
  if (!html.includes(marker)) throw new Error(`index.html is missing ${marker}`);
}
html = html.replace('<!--head-tags-->', headTags()).replace('<!--app-html-->', render());
await writeFile(htmlPath, html);

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
);

await writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`,
);

await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered index.html, sitemap.xml, and robots.txt for ${SITE_URL}`);
