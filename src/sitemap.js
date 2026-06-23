/**
 * Build an XML sitemap from crawled URLs.
 * @param {string[]} urls
 * @param {string} [baseUrl]
 * @returns {string}
 */
export function buildSitemap(urls, baseUrl = '') {
  const unique = [...new Set(urls)].sort();
  const entries = unique
    .map((url) => {
      const loc = escapeXml(url);
      return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

/**
 * @param {object[]} results - crawl results with url and status
 * @returns {string}
 */
export function sitemapFromResults(results) {
  const ok = results.filter((r) => r.status >= 200 && r.status < 400).map((r) => r.url);
  return buildSitemap(ok);
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
