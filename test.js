'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { app } = require('./app');

let server, base;
before(() => new Promise(r => { server = app.listen(0, () => { base = `http://127.0.0.1:${server.address().port}`; r(); }); }));
after(() => server.close());

const j = p => fetch(base + p, { headers: { 'Content-Type': 'application/json' } });

test('health endpoint', async () => {
  const r = await j('/health'); assert.strictEqual(r.status, 200);
  assert.strictEqual((await r.json()).status, 'ok');
});

test('meta endpoint', async () => {
  const r = await j('/api/meta'); assert.strictEqual(r.status, 200);
  const m = await r.json(); assert.strictEqual(m.name, 'netflix'); assert.strictEqual(m.version, '1.0.0');
});

test('titles catalog + filters', async () => {
  const all = await (await j('/api/titles')).json();
  assert.strictEqual(all.length, 16);
  const movies = await (await j('/api/titles?type=movie')).json();
  assert.strictEqual(movies.length, 11);
  assert.ok(movies.every(t => t.type === 'movie'));
  const tv = await (await j('/api/titles?type=tv')).json();
  assert.strictEqual(tv.length, 5);
  const search = await (await j('/api/titles?q=dune')).json();
  assert.strictEqual(search.length, 1);
  assert.strictEqual(search[0].title, 'Dune: Part Two');
});

test('single title + 404', async () => {
  const r = await j('/api/titles/dune2'); assert.strictEqual(r.status, 200);
  assert.strictEqual((await r.json()).year, 2024);
  assert.strictEqual((await j('/api/titles/nope')).status, 404);
});

test('stats endpoint', async () => {
  const s = await (await j('/api/stats')).json();
  assert.strictEqual(s.total, 16);
  assert.strictEqual(s.movies, 11);
  assert.strictEqual(s.tvShows, 5);
  assert.ok(s.averageRating > 8);
});

test('homepage serves landing page', async () => {
  const r = await j('/'); assert.strictEqual(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes('/style.css') && html.includes('/app.js'));
});
