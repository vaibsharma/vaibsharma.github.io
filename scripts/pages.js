// Runs after the build. Gives every route its own HTML file, so GitHub Pages
// returns 200 and shared links show the right title and description.
const fs = require('fs');
const path = require('path');
const entries = require('../src/Data/content.json');
const site = require('../src/Data/site.json');

const build = path.join(__dirname, '../build');
const template = fs.readFileSync(path.join(build, 'index.html'), 'utf8');

const escape = (text) =>
    text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const swap = (html, pattern, value) => {
    if (!pattern.test(html)) throw new Error(`public/index.html no longer matches ${pattern}`);
    return html.replace(pattern, (match, before, after) => before + escape(value) + after);
};

const render = ({ title, description, url }) => {
    let html = template;
    html = swap(html, /(<title>)[^<]*(<\/title>)/, title);
    html = swap(html, /(<meta name="description" content=")[^"]*(")/, description);
    html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, title);
    html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, description);
    html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
    html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
    return html;
};

const write = (route, html) => {
    const dir = path.join(build, route);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
};

const pages = [{ route: '/', title: site.title, description: site.description }]
    .concat(Object.keys(site.sections).map((key) => ({
        route: `/${key}/`,
        title: `${site.sections[key].title} | ${site.name}`,
        description: site.sections[key].intro
    })))
    .concat(entries.filter((entry) => !entry.external).map((entry) => ({
        route: `/${entry.section}/${entry.slug}/`,
        title: `${entry.title} | ${site.name}`,
        description: entry.summary
    })));

pages.forEach((page) => write(page.route, render({ ...page, url: site.url + page.route })));

// Old addresses
const redirects = { '/blog/': '/', '/reads/': '/notes/' };
Object.keys(redirects).forEach((from) => {
    const to = redirects[from];
    write(from, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title>` +
        `<link rel="canonical" href="${site.url}${to}"><meta http-equiv="refresh" content="0; url=${to}">` +
        `</head><body><a href="${to}">This page has moved</a></body></html>`);
});

fs.writeFileSync(path.join(build, '404.html'),
    render({ title: `Page not found | ${site.name}`, description: site.description, url: `${site.url}/` })
        .replace('<head>', '<head><meta name="robots" content="noindex">'));

fs.writeFileSync(path.join(build, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map((page) => `  <url><loc>${site.url}${page.route}</loc></url>`).join('\n') + '\n</urlset>\n');

console.log(`pages: ${pages.length} pages, ${Object.keys(redirects).length} redirects`);
