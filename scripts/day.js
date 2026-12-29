// The daily posts are written in the ml-learning repo, next to their code:
//   <section>/lessons/day-001-<topic>/README.md
//
// npm run day           start the next day
// npm run day:publish   push the day folders, copy the posts here, and publish the site
// `npm start` runs `day.js sync`, which only copies the posts, drafts included.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const matter = require('gray-matter');

const root = path.join(__dirname, '..');
const ml = path.resolve(process.env.ML_LEARNING_DIR || path.join(root, '../ml-learning'));
const mlUrl = 'https://github.com/vaibsharma/ml-learning/tree/main';
const blocks = require('../src/Data/days.json');
const site = require('../src/Data/site.json');

const stop = (message) => {
    console.error(message);
    process.exit(1);
};
const run = (cwd, command, ...args) => execFileSync(command, args, { cwd, stdio: 'inherit' });
const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();

const slugFor = (day) => `day-${String(day).padStart(3, '0')}`;
const list = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir) : []);

const findDays = () => {
    const days = [];
    list(ml).forEach((section) => list(path.join(ml, section, 'lessons')).forEach((name) => {
        const match = /^day-(\d{3})-/.exec(name);
        const folder = `${section}/lessons/${name}`;
        const file = path.join(ml, folder, 'README.md');
        if (!match || !fs.existsSync(file)) return;
        const text = fs.readFileSync(file, 'utf8');
        days.push({ day: Number(match[1]), folder, file, text, ...matter(text) });
    }));
    days.sort((a, b) => a.day - b.day);
    days.forEach((item, i) => {
        if (i && days[i - 1].day === item.day) stop(`Two folders for day ${item.day}: ${days[i - 1].folder}, ${item.folder}`);
    });
    return days;
};

const sync = () => findDays().forEach(({ day, folder, text }) => {
    fs.writeFileSync(path.join(root, 'content/days', `${slugFor(day)}.md`),
        text.replace(/^---\r?\n/, `---\n# Generated from ml-learning. Edit it there.\nrepo: ${mlUrl}/${folder}\n`));
});

const today = () => {
    const now = new Date();
    return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
        .map((part) => String(part).padStart(2, '0')).join('-');
};

const start = () => {
    const last = findDays().pop();
    if (last && last.data.draft) stop(`Day ${last.day} isn't published yet: ${last.file}`);
    const day = last ? last.day + 1 : 1;
    const plan = blocks.reduce((all, block) =>
        all.concat(block.topics.map((topic) => ({ topic, section: block.folder }))), []);
    if (day > plan.length) stop(`All ${plan.length} days are done.`);

    const { topic, section } = plan[day - 1];
    const name = topic.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const folder = path.join(ml, section, 'lessons', `${slugFor(day)}-${name}`);
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, 'README.md'), `---
title: ${JSON.stringify(topic)}
date: ${today()}
summary: ""
tags: []
draft: true
---

## What I did

## What clicked

## What's still confusing
`);
    console.log(`Day ${day}: ${topic}\n\nPost: ${folder}/README.md\nPut the day's code in the same folder, then run: npm run day:publish`);
};

// Headings with nothing under them, ignoring # lines inside code blocks.
const emptyHeadings = (body) => {
    const empty = [];
    let heading = null;
    let inCode = false;
    body.split('\n').forEach((line) => {
        if (/^\s*```/.test(line)) inCode = !inCode;
        if (!inCode && /^## /.test(line)) {
            if (heading) empty.push(heading);
            heading = line.slice(3);
        } else if (line.trim()) heading = null;
    });
    return heading ? empty.concat(heading) : empty;
};

const commitAndPush = (repo, branch, message, paths) => {
    run(repo, 'git', 'add', '--', ...paths);
    if (git(repo, 'diff', '--cached', '--name-only', '--', ...paths)) {
        run(repo, 'git', 'commit', '-m', message, '--', ...paths);
    }
    run(repo, 'git', 'push', 'origin', branch);
};

const publish = () => {
    const days = findDays();
    if (!days.length) stop('No days yet. Start one with: npm run day');
    days.forEach(({ file, data, content }) => {
        if (!data.title || !data.date) stop(`${file}: needs a title and a date.`);
        if (!data.summary) stop(`${file}: add a one-sentence summary.`);
        if (!content.trim()) stop(`${file}: the post is empty.`);
        const empty = emptyHeadings(content);
        if (empty.length) stop(`${file}: write something under these headings, or delete them: ${empty.join(', ')}`);
    });

    [[root, 'master'], [ml, 'main']].forEach(([repo, branch]) => {
        if (git(repo, 'branch', '--show-current') !== branch) stop(`Switch ${repo} to ${branch} first.`);
    });
    // The site is built from the files on disk, so nothing else here may be half-finished.
    const other = git(root, 'status', '--porcelain', '--untracked-files=all', '--', '.', ':!content/days', ':!docs');
    if (other) stop(`Commit or stash these changes first:\n${other}`);
    run(root, 'git', 'pull', '--ff-only', 'origin', 'master');
    run(ml, 'git', 'pull', '--ff-only', 'origin', 'main');

    days.forEach(({ file, text }) => {
        const published = text.replace(/^draft: true\r?\n/m, '');
        if (published !== text) fs.writeFileSync(file, published);
    });
    sync();
    run(root, 'npm', 'run', 'build:docs');

    // ml-learning goes first, so the site's code links work as soon as it's live.
    const { day, data } = days[days.length - 1];
    const message = `Day ${day}: ${data.title}`;
    commitAndPush(ml, 'main', message, days.map((item) => item.folder));
    commitAndPush(root, 'master', message, ['content/days', 'docs']);
    console.log(`\nDay ${day} is pushed. GitHub Pages usually updates within a few minutes:`);
    console.log(`${site.url}/days/${slugFor(day)}/`);
};

const command = process.argv[2];
if (!fs.existsSync(ml)) {
    if (command !== 'sync') stop(`Can't find ml-learning at ${ml}. Set ML_LEARNING_DIR to its folder.`);
    console.log('days: ml-learning not found, using the copies in content/days');
} else if (command === 'sync') sync();
else if (command === 'publish') publish();
else start();
