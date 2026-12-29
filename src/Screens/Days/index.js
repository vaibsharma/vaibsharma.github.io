import React from 'react';

import Days, { days, SIZE, TOTAL } from '../../Components/Days';
import EntryList from '../../Components/EntryList';
import useTitle from '../../Components/useTitle';
import blocks from '../../Data/days.json';
import site from '../../Data/site.json';

export default function DaysScreen() {
    const { title, intro } = site.sections.days;
    useTitle(title);
    return (
        <>
            <header className="page-header">
                <h1>{title}</h1>
                <p>{intro}</p>
                <p className="meta">{days.length} of {TOTAL} days published</p>
            </header>
            <Days />
            {days.length > 0 && (
                <section>
                    <h2>Daily posts</h2>
                    <EntryList entries={days} />
                </section>
            )}
            <section>
                <h2>The plan</h2>
                {blocks.map((block, i) => (
                    <details className="plan" key={block.name}>
                        <summary>
                            Days {i * SIZE + 1} to {(i + 1) * SIZE}: {block.name}
                        </summary>
                        <p>Goal: {block.goal}.</p>
                        <ol start={i * SIZE + 1}>
                            {block.topics.map((topic) => <li key={topic}>{topic}</li>)}
                        </ol>
                    </details>
                ))}
            </section>
        </>
    );
}
