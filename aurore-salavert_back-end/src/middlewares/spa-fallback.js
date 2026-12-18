'use strict';

const fs = require('node:fs');
const path = require('node:path');
const serveStatic = require('koa-static');

const isStrapiPath = (pathname) =>
  pathname === '/api' ||
  pathname.startsWith('/api/') ||
  pathname === '/admin' ||
  pathname.startsWith('/admin/');

module.exports = (config = {}) => {
  const siteDirectory = config.siteDirectory || path.resolve(__dirname, '../../public/site');
  const serveSite = serveStatic(siteDirectory, { index: false });

  return async (ctx, next) => {
    await serveSite(ctx, next);

    if (
      !['GET', 'HEAD'].includes(ctx.method) ||
      ctx.status !== 404 ||
      isStrapiPath(ctx.path) ||
      !ctx.accepts('html')
    ) {
      return;
    }

    const indexFile = path.join(siteDirectory, 'index.html');
    if (!fs.existsSync(indexFile)) {
      return;
    }

    const isKnownPage =
      ctx.path === '/' ||
      /^\/privacy-policy\/?$/.test(ctx.path) ||
      /^\/project\/[^/]+\/?$/.test(ctx.path);

    ctx.status = isKnownPage ? 200 : 404;
    ctx.type = 'html';
    ctx.body = fs.createReadStream(indexFile);
  };
};
