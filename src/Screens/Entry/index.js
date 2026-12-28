import React from 'react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';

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

export default function Entry({ entry }) {
    useTitle(entry.title);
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
                    remarkPlugins={[gfm]}
                    components={components}
                >
                    {entry.body}
                </ReactMarkdown>
            </div>
        </article>
    );
}
