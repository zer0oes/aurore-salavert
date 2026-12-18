'use strict';

const fs = require('node:fs');
const path = require('node:path');

const frontendBuild = path.join(
  __dirname,
  '..',
  'aurore-salavert_front-end',
  'dist',
  'aurore-salavert_front-end'
);
const strapiPublic = path.join(
  __dirname,
  '..',
  'aurore-salavert_back-end',
  'public',
  'site'
);

if (!fs.existsSync(path.join(frontendBuild, 'index.html'))) {
  throw new Error(`Angular build not found: ${frontendBuild}`);
}

fs.cpSync(frontendBuild, strapiPublic, { recursive: true });
