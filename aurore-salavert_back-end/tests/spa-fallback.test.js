'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { once } = require('node:events');
const Koa = require('koa');
const test = require('node:test');
const spaFallback = require('../src/middlewares/spa-fallback');

test('serves Angular routes and assets without swallowing Strapi API errors', async () => {
  const siteDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-site-'));
  fs.writeFileSync(path.join(siteDirectory, 'index.html'), '<main>portfolio</main>');
  fs.writeFileSync(path.join(siteDirectory, 'main.js'), 'window.portfolio = true;');

  const app = new Koa();
  app.use(async (ctx, next) => {
    await next();
    if (ctx.path.startsWith('/api/')) {
      ctx.type = 'application/json';
      ctx.body = { error: 'Not Found' };
    }
  });
  app.use(spaFallback({ siteDirectory }));
  app.use((ctx) => {
    if (ctx.path === '/') {
      ctx.redirect('/admin');
      return;
    }

    ctx.status = 404;
  });

  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;

  try {
    const home = await fetch(origin, { headers: { accept: 'text/html' } });
    assert.equal(home.status, 200);
    assert.match(await home.text(), /portfolio/);

    const project = await fetch(`${origin}/project/example`, {
      headers: { accept: 'text/html' },
    });
    assert.equal(project.status, 200);

    const head = await fetch(`${origin}/project/example`, { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(await head.text(), '');

    const asset = await fetch(`${origin}/main.js`);
    assert.equal(await asset.text(), 'window.portfolio = true;');

    const unknownPage = await fetch(`${origin}/not-a-route`, {
      headers: { accept: 'text/html' },
    });
    assert.equal(unknownPage.status, 404);
    assert.match(await unknownPage.text(), /portfolio/);

    const notFoundRoute = await fetch(`${origin}/404`, {
      headers: { accept: 'text/html' },
    });
    assert.equal(notFoundRoute.status, 404);

    const apiError = await fetch(`${origin}/api/missing`, {
      headers: { accept: 'text/html' },
    });
    assert.equal(apiError.status, 404);
    assert.deepEqual(await apiError.json(), { error: 'Not Found' });
  } finally {
    server.close();
    await once(server, 'close');
    fs.rmSync(siteDirectory, { recursive: true, force: true });
  }
});
