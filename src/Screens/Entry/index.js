import React from 'react';
import { Link } from 'react-router-dom';
import ReactMarkdown, { uriTransformer } from 'react-markdown';
import gfm from 'remark-gfm';
import math from 'remark-math';
import katex from 'rehype-katex';
import 'katex/dist/katex.min.css';

import { days } from '../../Components/Days';
import Meta from '../../Components/Meta';
import useTitle from '../../Components/useTitle';
import site from '../../Data/site.json';
import highlight from './highlight';

// Wide tables scroll on their own, so the page doesn't.
const components = {
    table: ({ children }) => <div className="table-wrap"><table>{children}</table></div>,
    code: ({ inline, className, children }) => {
        const language = (className || '').replace('language-', '');
        const html = inline ? null : highlight(String(children), language);
        return html
            ? <code className={className} dangerouslySetInnerHTML={{ __html: html }} />
            : <code className={className}>{children}</code>;
    }
};

// Daily posts are written in the ml-learning repo, so files they mention live there.
const fromRepo = (entry, view) => (url) => {
    const isRelative = !/^([a-z]+:|\/|#)/i.test(url);
    return entry.section === 'days' && isRelative
        ? `${entry.repo.replace('/tree/', `/${view}/`)}/${url.replace(/^\.\//, '')}`
        : uriTransformer(url);
};

export default function Entry({ entry }) {
    useTitle(entry.title);
    const index = days.indexOf(entry);
    const previous = index >= 0 && days[index + 1];
    const next = index > 0 && days[index - 1];
    return (
        <article>
            <header className="page-header">
                <Link to={`/${entry.section}/`}>{site.sections[entry.section].title}</Link>
                <h1>{entry.title}</h1>
                <p>{entry.summary}</p>
                <Meta entry={entry} />
                {entry.repo && <a href={entry.repo}>Code</a>}
            </header>
            <div className="prose">
                <ReactMarkdown
                    remarkPlugins={[gfm, math]}
                    rehypePlugins={[katex]}
                    transformLinkUri={fromRepo(entry, 'blob')}
                    transformImageUri={fromRepo(entry, 'raw')}
                    components={components}
                >
                    {entry.body}
                </ReactMarkdown>
            </div>
            {(previous || next) && (
                <nav className="day-nav" aria-label="Days">
                    {previous && <Link to={`/days/${previous.slug}/`}>Day {previous.day}: {previous.title}</Link>}
                    {next && <Link className="next" to={`/days/${next.slug}/`}>Day {next.day}: {next.title}</Link>}
                </nav>
            )}
        </article>
    );
}
