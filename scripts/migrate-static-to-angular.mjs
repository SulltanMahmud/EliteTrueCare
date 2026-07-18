import { mkdirSync, copyFileSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';

const root = process.cwd();

function sourcePath(...parts) {
  const primary = join(root, ...parts);
  if (existsSync(primary)) return primary;
  const legacy = join(root, 'legacy-static', ...parts);
  if (existsSync(legacy)) return legacy;
  if (parts.length === 1 && parts[0] === 'css') return join(root, 'legacy-static', 'original-css');
  if (parts.length === 1 && parts[0] === 'js') return join(root, 'legacy-static', 'original-js');
  if (parts.length === 1 && parts[0].startsWith('css/')) return join(root, 'legacy-static', 'original-css', parts[0].slice(4));
  if (parts.length === 1 && parts[0].startsWith('js/')) return join(root, 'legacy-static', 'original-js', parts[0].slice(3));
  if (parts.length === 1 && parts[0].endsWith('.html')) return join(root, 'legacy-static', 'original-pages', parts[0]);
  return legacy;
}

function ensureDir(path) {
  mkdirSync(path, { recursive: true });
}

function write(path, content) {
  ensureDir(dirname(path));
  writeFileSync(path, content.replace(/\r\n/g, '\n'), 'utf8');
}

function copyDir(from, to) {
  if (!existsSync(from)) return;
  ensureDir(to);
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dst);
    else copyFileSync(src, dst);
  }
}

function normalizeAssetPaths(value) {
  return value
    .replace(/src="\s*\.\/Image\//g, 'src="/assets/images/')
    .replace(/src="\s*Image\//g, 'src="/assets/images/')
    .replace(/src="\s*\.\/productMain\//g, 'src="/assets/products/')
    .replace(/src="\s*productMain\//g, 'src="/assets/products/')
    .replace(/src="\s*\.\/assests\/beauty products with png format\//g, 'src="/assets/beauty/')
    .replace(/href="\s*app\/app-release\.apk/g, 'href="/assets/app/app-release.apk')
    .replace(/url\(&quot;\.?(?:\/)?Image\//g, 'url(&quot;/assets/images/')
    .replace(/url\(["']?\.?(?:\/)?Image\//g, "url('/assets/images/")
    .replace(/url\(["']?\/Image\//g, "url('/assets/images/")
    .replace(/\.\.\/Image\//g, '/assets/images/')
    .replace(/\/Image\//g, '/assets/images/')
    .replace(/\.\/Image\//g, '/assets/images/')
    .replace(/Image\//g, '/assets/images/')
    .replace(/\.\/productMain\//g, '/assets/products/')
    .replace(/\.\/assests\/beauty products with png format\//g, '/assets/beauty/')
    .replace(/"\s*\.\/assets\/images\//g, '"/assets/images/')
    .replace(/"\s*\.\/assets\/products\//g, '"/assets/products/')
    .replace(/"\s*\.\/assets\/beauty\//g, '"/assets/beauty/')
    .replace(/url\('([^']+)"\)/g, 'url("$1")')
    .replace(/href="index\.html"/g, 'routerLink="/"')
    .replace(/href="about\.html"/g, 'routerLink="/about"')
    .replace(/href="product\.html"/g, 'routerLink="/products"')
    .replace(/href="advisor\.html"/g, 'routerLink="/team"')
    .replace(/href="testi\.html"/g, 'routerLink="/testimonials"')
    .replace(/href="Programgallery\.html"/g, 'routerLink="/gallery"')
    .replace(/href="Events\.html"/g, 'routerLink="/future-projects"')
    .replace(/href="elite-true-care\.html"/g, 'routerLink="/elite-true-care"')
    .replace(/href="contact\.html"/g, 'routerLink="/contact"');
}

function extractPageContent(file) {
  const html = readFileSync(sourcePath(file), 'utf8');
  const marker = '<!-- Navbar End-->';
  const markerIndex = html.indexOf(marker);
  if (markerIndex < 0) throw new Error(`Cannot find navbar marker in ${file}`);
  let fragment = html.slice(markerIndex + marker.length);
  const footerComment = fragment.indexOf('<!-- Footer Start');
  const footerTag = fragment.indexOf('<footer');
  const stop = [footerComment, footerTag].filter((idx) => idx >= 0).sort((a, b) => a - b)[0];
  if (stop >= 0) fragment = fragment.slice(0, stop);
  return normalizeAssetPaths(fragment.trim());
}

function componentClassName(name) {
  return name
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('') + 'PageComponent';
}

function writeStaticPage(name, source) {
  const className = componentClassName(name);
  const base = join(root, 'src/app/pages', name);
  write(join(base, `${name}.component.html`), extractPageContent(source));
  write(join(base, `${name}.component.ts`), `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-${name}-page',
  imports: [RouterLink],
  templateUrl: './${name}.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ${className} {}
`);
}

function readProductCatalog() {
  const js = readFileSync(sourcePath('js/product.js'), 'utf8');
  const start = js.indexOf('const data = ');
  const marker = js.indexOf('RENDER CARDS', start);
  const end = marker >= 0 ? js.lastIndexOf('};', marker) + 1 : -1;
  if (start < 0 || end < 0) throw new Error('Cannot extract product data');
  const literal = js.slice(start + 'const data = '.length, end);
  return normalizeAssetPaths(literal).replace(/;\s*$/, '');
}

copyDir(sourcePath('Image'), join(root, 'public/assets/images'));
copyDir(sourcePath('productMain'), join(root, 'public/assets/products'));
copyDir(sourcePath('app'), join(root, 'public/assets/app'));
copyDir(sourcePath('assests/beauty products with png format'), join(root, 'public/assets/beauty'));

const legacyCss = [
  '/* Generated from css/styles.css and css/responsive.css during the Angular migration. */',
  normalizeAssetPaths(readFileSync(sourcePath('css/styles.css'), 'utf8')),
  normalizeAssetPaths(readFileSync(sourcePath('css/responsive.css'), 'utf8')),
].join('\n\n');
write(join(root, 'src/styles.css'), legacyCss);

for (const [name, source] of [
  ['home', 'index.html'],
  ['about', 'about.html'],
  ['team', 'advisor.html'],
  ['testimonials', 'testi.html'],
  ['gallery', 'Programgallery.html'],
  ['future-projects', 'Events.html'],
  ['elite-true-care', 'elite-true-care.html'],
  ['contact', 'contact.html'],
]) {
  writeStaticPage(name, source);
}

write(join(root, 'src/app/features/products/product-data.ts'), `export type ProductCategory = 'health' | 'personal' | 'upcoming';

export interface ProductItem {
  name: string;
  desc: string;
  badge: string;
  fullDesc: string;
  benefits: string[];
  img: string;
}

export const PRODUCT_TABS: Array<{ key: ProductCategory; label: string }> = [
  { key: 'health', label: 'Health Care' },
  { key: 'personal', label: 'Personal Care' },
  { key: 'upcoming', label: 'Upcoming Products' },
];

export const PRODUCT_CATALOG: Record<ProductCategory, ProductItem[]> = ${readProductCatalog()};
`);

for (const path of [
  join(root, 'legacy-static'),
  join(root, 'src/app/core/layout'),
  join(root, 'src/app/core/services'),
  join(root, 'src/app/shared'),
  join(root, 'src/app/features/products'),
]) {
  ensureDir(path);
}

for (const file of ['index.html', 'about.html', 'advisor.html', 'contact.html', 'Events.html', 'product.html', 'Programgallery.html', 'elite-true-care.html', 'testi.html']) {
  const target = join(root, 'legacy-static', basename(file));
  const source = sourcePath(file);
  if (existsSync(source) && source !== target && !existsSync(target)) copyFileSync(source, target);
}

if (existsSync(join(root, 'legacy-static/css'))) rmSync(join(root, 'legacy-static/css'), { recursive: true, force: true });
if (existsSync(join(root, 'legacy-static/js'))) rmSync(join(root, 'legacy-static/js'), { recursive: true, force: true });
copyDir(sourcePath('css'), join(root, 'legacy-static/css'));
copyDir(sourcePath('js'), join(root, 'legacy-static/js'));
