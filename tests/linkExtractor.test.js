import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { extractLinks } from '../src/linkExtractor.js';

describe('extractLinks', () => {
  const base = 'https://example.com/page';

  it('extracts same-origin links', () => {
    const html = `
      <html><body>
        <a href="/about">About</a>
        <a href="https://example.com/contact">Contact</a>
        <a href="https://other.com/x">External</a>
        <a href="#section">Hash</a>
      </body></html>`;
    const links = extractLinks(html, base);
    assert.ok(links.includes('https://example.com/about'));
    assert.ok(links.includes('https://example.com/contact'));
    assert.ok(!links.includes('https://other.com/x'));
  });
});
