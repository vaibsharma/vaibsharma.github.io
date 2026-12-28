import React from 'react';

import EntryList from '../../Components/EntryList';
import useTitle from '../../Components/useTitle';
import entries from '../../Data/content.json';
import { reading } from '../../Data/reading';
import site from '../../Data/site.json';

export default function List({ section }) {
    const { title, intro } = site.sections[section];
    useTitle(title);
    const items = entries.filter((entry) => entry.section === section);
    return (
        <>
            <header className="page-header">
                <h1>{title}</h1>
                <p>{intro}</p>
            </header>
            {items.length > 0 ? <EntryList entries={items} /> : <p>Nothing published yet.</p>}
            {section === 'notes' && (
                <section>
                    <h2>Reading</h2>
                    <ul className="reading">
                        {reading.map((book) => (
                            <li key={book.title}>
                                <cite>{book.title}</cite>
                                <span className="author">{book.author}</span>
                                <span className="meta">{book.now ? 'Reading now' : 'Up next'}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </>
    );
}
