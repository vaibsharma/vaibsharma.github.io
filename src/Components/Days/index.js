import React from 'react';
import { Link } from 'react-router-dom';

import entries from '../../Data/content.json';
import blocks from '../../Data/days.json';

export const SIZE = 20;
export const TOTAL = blocks.length * SIZE;

// Newest day first.
export const days = entries.filter((entry) => entry.section === 'days').sort((a, b) => b.day - a.day);

const byNumber = days.reduce((all, entry) => ({ ...all, [entry.day]: entry }), {});

export default function Days() {
    return (
        <ol className="days">
            {blocks.map((block, i) => (
                <li key={block.name}>
                    <span className="trace-name">{block.name}</span>
                    <ol className="days-row">
                        {block.topics.map((topic, j) => {
                            const day = i * SIZE + j + 1;
                            const entry = byNumber[day];
                            const label = `Day ${day}: ${entry ? entry.title : topic}`;
                            return (
                                <li key={day}>
                                    {entry
                                        ? (
                                            <Link
                                                className={entry === days[0] ? 'day is-latest' : 'day'}
                                                to={`/days/${entry.slug}/`}
                                                title={label}
                                                aria-label={label}
                                            />
                                        )
                                        : <span className="day" title={label} />}
                                </li>
                            );
                        })}
                    </ol>
                </li>
            ))}
        </ol>
    );
}
