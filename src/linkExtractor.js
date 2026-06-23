import * as cheerio from 'cheerio';

/**
 * Extract same-origin links from HTML.
 * @param {string} html
 * @param {string} baseUrl
 * @returns {string[]}
 */
export function extractLinks(html, baseUrl) {
  const $ = cheerio.load(html);
  const base = new URL(baseUrl);
  const links = new Set();

  $('a[href]').each((_, el) => {
    const href = $(el).attr('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:')) return;
    try {
      const resolved = new URL(href, base).href;
      const url = new URL(resolved);
      if (url.origin === base.origin) {
        links.add(url.href.split('#')[0]);
      }
    } catch {
      // skip invalid URLs
    }
  });

  return [...links];
}
