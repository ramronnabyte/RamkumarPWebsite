import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const { render } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href);

const pages = { '/': 'index', '/about': 'about', '/experience': 'experience', '/research': 'research', '/frameworks': 'frameworks' };
const marker = '<div id="root"></div>';

for (const [path, name] of Object.entries(pages)) {
  const file = resolve('dist', `${name}.html`);
  const html = readFileSync(file, 'utf8');
  if (!html.includes(marker)) throw new Error(`${name}.html: root marker not found`);
  const body = render(path);
  if (!body.includes('<h1')) throw new Error(`${path}: no <h1>`);
  writeFileSync(file, html.replace(marker, () => `<div id="root">${body}</div>`));
  console.log(`pre-rendered ${path}`);
}

rmSync(resolve('.ssr'), { recursive: true, force: true });
