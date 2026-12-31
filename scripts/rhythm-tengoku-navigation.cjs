'use strict';
// Generates static navigation. No browser JavaScript or build dependency is required to view the pages.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const pages = [
  { id: 'home', file: 'index.html', href: '', label: '返回总导航' },
  { id: 'article', file: 'rhythm-tengoku-native-port.html', href: 'rhythm-tengoku-native-port.html', label: '游戏介绍' },
  { id: 'hd', file: 'rhythm-tengoku-hd-windows/index.html', href: 'rhythm-tengoku-hd-windows/', label: 'Windows 高清版（推荐）' },
  { id: 'windows', file: 'rhythm-tengoku-windows/index.html', href: 'rhythm-tengoku-windows/', label: 'Windows 普通版' },
  { id: 'android', file: 'rhythm-tengoku-android/index.html', href: 'rhythm-tengoku-android/', label: '安卓版' },
  { id: 'mac', file: 'rhythm-tengoku-mac/index.html', href: 'rhythm-tengoku-mac/', label: 'Mac 版' },
  { id: 'psp', file: 'rhythm-tengoku-psp/index.html', href: 'rhythm-tengoku-psp/', label: 'PSP 版' }
];
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
function relativeLink(from, to) {
  const target = to.href.replace(/\/$/, '') || '.';
  let result = path.posix.relative(path.posix.dirname(from.file), target) || '.';
  if (to.href === '' || to.href.endsWith('/')) result += '/';
  return result;
}
function anchor(from, to, current = false) {
  return `<a href="${escape(relativeLink(from, to))}" data-rt-page="${to.id}"${current ? ' aria-current="page"' : ''}>${to.label}</a>`;
}
function footerNav(page) {
  return `<!-- rhythm-navigation:footer -->\n<nav class="rt-footer-nav" aria-label="节奏天国导航">${pages.map(p => anchor(page, p, p.id === page.id)).join('\n')}</nav>\n<!-- /rhythm-navigation:footer -->`;
}
function breadcrumbs(page) {
  if (page.id === 'home') return '';
  const trail = [anchor(page, pages[0])];
  if (page.id !== 'article') trail.push(anchor(page, pages[1]));
  trail.push(`<span aria-current="page">${page.label}</span>`);
  return `<!-- rhythm-navigation:breadcrumbs -->\n<nav class="rt-breadcrumbs" aria-label="当前位置">${trail.join('<span class="rt-separator" aria-hidden="true">›</span>')}</nav>\n<!-- /rhythm-navigation:breadcrumbs -->`;
}
function applyNavigation(html, file) {
  const page = pages.find(p => p.file === file);
  assert(page, `Unknown page: ${file}`);
  const newline = html.includes('\r\n') ? '\r\n' : '\n';
  const style = `<link rel="stylesheet" href="${path.posix.dirname(file) === '.' ? '' : '../'}rhythm-tengoku-navigation.css">`;
  if (!/<link\b[^>]*href="(?:\.\.\/)?rhythm-tengoku-navigation\.css"[^>]*>/.test(html)) html = html.replace('</head>', `${style}${newline}</head>`);

  if (page.id !== 'home') {
    const block = breadcrumbs(page).replaceAll('\n', newline);
    const marker = /<!-- rhythm-navigation:breadcrumbs -->[\s\S]*?<!-- \/rhythm-navigation:breadcrumbs -->/;
    if (marker.test(html)) html = html.replace(marker, () => block);
    else if (/<nav class="(?:breadcrumb|crumbs)"[^>]*>[\s\S]*?<\/nav>/.test(html)) html = html.replace(/<nav class="(?:breadcrumb|crumbs)"[^>]*>[\s\S]*?<\/nav>/, () => block);
    else {
      assert(/<body>\s*<main>/.test(html), `Main element missing: ${file}`);
      html = html.replace(/(<body>\s*<main>)/, `$1${newline}${block}`);
    }
  }

  const navigation = footerNav(page).replaceAll('\n', newline);
  const marker = /<!-- rhythm-navigation:footer -->[\s\S]*?<!-- \/rhythm-navigation:footer -->/;
  if (marker.test(html)) html = html.replace(marker, () => navigation);
  else if (page.id === 'home') {
    assert(/<nav class="game-links"[\s\S]*?<\/nav>/.test(html));
    html = html.replace(/<nav class="game-links"[\s\S]*?<\/nav>/, () => navigation);
  } else {
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    assert(footer, `Footer missing: ${file}`);
    let next;
    if (page.id === 'article') next = footer.replace(/<a href="\.\/">[^<]*<\/a>/, () => navigation);
    else {
      assert(/<nav\b[\s\S]*?<\/nav>/.test(footer));
      next = footer.replace(/<nav\b[\s\S]*?<\/nav>/, () => navigation);
    }
    html = html.replace(footer, () => next);
  }
  if (page.id === 'article') html = html.replace('<footer class="article-footer">', '<footer class="article-footer rt-footer">');
  return html;
}

if (require.main === module) {
  const root = path.resolve(__dirname, '..');
  const changed = [];
  for (const page of pages) {
    const file = path.join(root, page.file);
    const original = fs.readFileSync(file, 'utf8');
    const next = applyNavigation(original, page.file);
    if (next !== original) { fs.writeFileSync(file, next); changed.push(page.file); }
  }
  console.log(JSON.stringify({ changed }));
}
module.exports = { pages, relativeLink, breadcrumbs, footerNav, applyNavigation };
