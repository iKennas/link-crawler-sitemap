import { parentPort, workerData } from 'worker_threads';
import { fetchPage } from './crawler.js';

const { url } = workerData;

fetchPage(url)
  .then((result) => parentPort.postMessage(result))
  .catch((err) => parentPort.postMessage({ url, status: 0, links: [], error: err.message }));
