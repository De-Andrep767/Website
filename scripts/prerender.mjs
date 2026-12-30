import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const metaPath = path.join(rootDir, 'src', 'data', 'routeMeta.json');

const { siteUrl, routes } = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  console.error('Missing dist/index.html. Run `vite build` before prerendering.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(baseHtmlPath, 'utf8');

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaByName(html, name, content) {
  const regex = new RegExp(`<meta\\s+name="${name}"\\s+content="[\\s\\S]*?"\\s*/?>`, 'i');
  const tag = `<meta name="${name}" content="${escapeAttr(content)}" />`;
  return regex.test(html) ? html.replace(regex, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function replaceMetaByProperty(html, property, content) {
  const regex = new RegExp(`<meta\\s+property="${property}"\\s+content="[\\s\\S]*?"\\s*/?>`, 'i');
  const tag = `<meta property="${property}" content="${escapeAttr(content)}" />`;
  return regex.test(html) ? html.replace(regex, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function injectRouteMeta(html, meta) {
  const pageUrl = `${siteUrl}${meta.path === '/' ? '/' : meta.path}`;
  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeText(meta.title)}</title>`);
  out = replaceMetaByName(out, 'description', meta.description);
  out = replaceMetaByName(out, 'robots', meta.noIndex ? 'noindex, follow' : 'index, follow');
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(pageUrl)}" />`
  );

  out = replaceMetaByProperty(out, 'og:url', pageUrl);
  out = replaceMetaByProperty(out, 'og:title', meta.title);
  out = replaceMetaByProperty(out, 'og:description', meta.description);
  out = replaceMetaByProperty(out, 'og:image', meta.ogImage);
  out = replaceMetaByProperty(out, 'og:image:alt', meta.ogImageAlt);

  out = replaceMetaByName(out, 'twitter:title', meta.title);
  out = replaceMetaByName(out, 'twitter:description', meta.description);
  out = replaceMetaByName(out, 'twitter:image', meta.ogImage);
  out = replaceMetaByName(out, 'twitter:image:alt', meta.ogImageAlt);

  return out;
}

const prerendered = [];

for (const [key, meta] of Object.entries(routes)) {
  if (!meta.prerender) continue;
  const slug = meta.path.replace(/^\/+|\/+$/g, '');
  if (!slug) continue;

  const routeDir = path.join(distDir, slug);
  fs.mkdirSync(routeDir, { recursive: true });
  const outputFile = path.join(routeDir, 'index.html');
  const html = injectRouteMeta(templateHtml, meta);
  fs.writeFileSync(outputFile, html, 'utf8');
  prerendered.push(`/${slug}/index.html (${key})`);
}

const heroPreloadTag = `    <link rel="preload" as="image" type="image/webp" imagesrcset="/images/hero-fallback-512w.webp 512w, /images/hero-fallback.webp 1024w" imagesizes="(max-width: 640px) 92vw, (max-width: 1024px) 440px, 520px" fetchpriority="high" />`;
if (!templateHtml.includes('imagesrcset="/images/hero-fallback-512w.webp')) {
  const homeHtml = templateHtml.replace('</head>', `${heroPreloadTag}\n  </head>`);
  fs.writeFileSync(baseHtmlPath, homeHtml, 'utf8');
}

// Exclude unreferenced uploaded attachment scratch assets (e.g. 2MB PNG) from production deploy output
const unusedAssetsDir = path.join(distDir, 'assets', 'aistudio');
if (fs.existsSync(unusedAssetsDir)) {
  fs.rmSync(unusedAssetsDir, { recursive: true, force: true });
  console.log('Excluded unreferenced dist/assets/aistudio from production output.');
}

console.log(`Prerendered ${prerendered.length} route HTML files:\n- ${prerendered.join('\n- ')}`);
