# link-crawler-sitemap

A parallel website crawler that discovers internal links, flags 404s, and generates an XML sitemap. Uses Node.js worker threads for concurrent fetches and Cheerio for HTML parsing.

## Features

- BFS crawl limited to same-origin links
- Worker-thread parallel fetching (configurable concurrency)
- 404 / broken link detection
- XML sitemap generation (valid URLs only)
- Cheerio-based link extraction

## Quick start

```bash
npm install
node -e "import('./src/index.js').then(m => m.crawl('https://example.com', {maxPages: 10}).then(console.log))"
```

## API

```js
import { crawl } from './src/index.js';

const { results, broken, sitemap } = await crawl('https://example.com', {
  maxPages: 50,
  concurrency: 4,
});

console.log(broken);   // URLs that returned 404
console.log(sitemap);  // XML string
```

## Project layout

```
src/
  crawler.js        Worker pool + fetch logic
  worker.js         Worker thread entry
  linkExtractor.js  Cheerio link parser
  sitemap.js        XML sitemap builder
  index.js          Public crawl API
tests/
```

## Tests

```bash
npm test
```

## License

MIT
