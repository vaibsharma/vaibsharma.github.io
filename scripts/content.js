// Turns content/<section>/*.md into src/Data/content.json.
// Drafts are included only with --drafts (used by `npm start`).
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const root = path.join(__dirname, '..');
const withDrafts = process.argv.includes('--drafts');
const sections = Object.keys(require('../src/Data/site.json').sections);
const statuses = ['planned', 'running', 'done'];

const fail = (file, message) => {
    console.error(`${file}: ${message}`);
    process.exit(1);
};

const readEntry = (section, name) => {
    const file = path.join('content', section, name);
    const { data, content } = matter(fs.readFileSync(path.join(root, file), 'utf8'));

    if (!data.title || (!data.summary && !data.draft)) fail(file, 'needs a title and a summary');
    if (!data.external && !data.date) fail(file, 'needs a date');
    if (section === 'lab' && !statuses.includes(data.status)) {
        fail(file, `status must be one of: ${statuses.join(', ')}`);
    }

    const slug = name.replace(/\.md$/, '');
    if (section === 'days' && !/^day-\d{3}$/.test(slug)) fail(file, 'must be named like day-001.md');

    const date = data.date ? new Date(data.date) : null;
    if (date && isNaN(date)) fail(file, 'date must look like 2026-01-31');

    return {
        ...data,
        section,
        slug,
        ...(section === 'days' && { day: Number(slug.slice(4)) }),
        date: date && date.toISOString().slice(0, 10),
        tags: data.tags || [],
        body: content.trim()
    };
};

const entries = sections
    .reduce((all, section) => {
        const dir = path.join(root, 'content', section);
        if (!fs.existsSync(dir)) return all;
        const names = fs.readdirSync(dir).filter((name) => name.endsWith('.md'));
        return all.concat(names.map((name) => readEntry(section, name)));
    }, [])
    .filter((entry) => withDrafts || !entry.draft)
    // Work in progress first, then newest first.
    .sort((a, b) =>
        (b.status === 'running') - (a.status === 'running') ||
        (b.date || '').localeCompare(a.date || ''));

fs.mkdirSync(path.join(root, 'src/Data'), { recursive: true });
fs.writeFileSync(path.join(root, 'src/Data/content.json'), JSON.stringify(entries, null, 2));
console.log(`content: ${entries.length} entries${withDrafts ? ', drafts included' : ''}`);
