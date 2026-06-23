import { fetchInWorker } from './crawler.js';
import { sitemapFromResults } from './sitemap.js';

/**
 * BFS crawl using worker threads for parallel fetches.
 * @param {string} startUrl
 * @param {object} [options]
 * @param {number} [options.maxPages=50]
 * @param {number} [options.concurrency=4]
 */
export async function crawl(startUrl, options = {}) {
  const { maxPages = 50, concurrency = 4 } = options;
  const origin = new URL(startUrl).origin;
  const visited = new Set();
  const queue = [startUrl];
  const results = [];
  const broken = [];

  while (queue.length > 0 && results.length < maxPages) {
    const batch = queue.splice(0, concurrency);
    const batchResults = await Promise.all(
      batch.filter((u) => !visited.has(u)).map((u) => fetchInWorker(u))
    );

    for (const result of batchResults) {
      if (visited.has(result.url)) continue;
      visited.add(result.url);
      results.push(result);

      if (result.is404 || result.status === 404) {
        broken.push(result.url);
      }

      for (const link of result.links || []) {
        if (!visited.has(link) && link.startsWith(origin)) {
          queue.push(link);
        }
      }
    }
  }

  return { results, broken, sitemap: sitemapFromResults(results) };
}
