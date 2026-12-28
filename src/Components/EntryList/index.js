import React from 'react';
import { Link } from 'react-router-dom';
import Meta from '../Meta';

export default function EntryList({ entries }) {
    return (
        <ul className="entries">
            {entries.map((entry) => (
                <li key={`${entry.section}/${entry.slug}`}>
                    <h3>
                        {entry.external
                            ? <a href={entry.external}>{entry.title}</a>
                            : <Link to={`/${entry.section}/${entry.slug}/`}>{entry.title}</Link>}
                    </h3>
                    <p>{entry.summary}</p>
                    <Meta entry={entry} />
                </li>
            ))}
        </ul>
    );
}
