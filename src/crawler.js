import { Worker } from 'worker_threads';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { extractLinks } from './linkExtractor.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Fetch a URL and return status + extracted links.
 * @param {string} url
 * @param {typeof fetch} [fetchFn]
 */
export async function fetchPage(url, fetchFn = fetch) {
  const response = await fetchFn(url, { redirect: 'follow' });
  const status = response.status;
  let links = [];

  if (response.ok) {
    const html = await response.text();
    links = extractLinks(html, url);
  }

  return { url, status, links, is404: status === 404 };
}

/**
 * Run fetch in a worker thread.
 * @param {string} url
 * @returns {Promise<{url: string, status: number, links: string[], is404: boolean}>}
 */
export function fetchInWorker(url) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(join(__dirname, 'worker.js'), {
      workerData: { url },
    });
    worker.on('message', resolve);
    worker.on('error', reject);
    worker.on('exit', (code) => {
      if (code !== 0) reject(new Error(`worker exited with code ${code}`));
    });
  });
}
