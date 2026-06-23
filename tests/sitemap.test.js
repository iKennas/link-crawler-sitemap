import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildSitemap, sitemapFromResults } from '../src/sitemap.js';

describe('sitemap', () => {
  it('buildSitemap generates valid XML', () => {
    const xml = buildSitemap(['https://example.com/', 'https://example.com/about']);
    assert.ok(xml.includes('<?xml version="1.0"'));
    assert.ok(xml.includes('<loc>https://example.com/</loc>'));
    assert.ok(xml.includes('<loc>https://example.com/about</loc>'));
  });

  it('sitemapFromResults filters 404s', () => {
    const results = [
      { url: 'https://example.com/', status: 200 },
      { url: 'https://example.com/missing', status: 404 },
    ];
    const xml = sitemapFromResults(results);
    assert.ok(xml.includes('https://example.com/'));
    assert.ok(!xml.includes('missing'));
  });

  it('escapes XML entities', () => {
    const xml = buildSitemap(['https://example.com/?a=1&b=2']);
    assert.ok(xml.includes('&amp;'));
  });
});
