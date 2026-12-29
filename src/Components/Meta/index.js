import React from 'react';

const statusLabels = { planned: 'Up next', running: 'In progress', done: 'Done' };

const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function Meta({ entry }) {
    const { day, date, status, draft, external, tags } = entry;
    return (
        <p className="meta">
            {draft && <span className="status is-draft">Draft</span>}
            {day && <span>Day {day}</span>}
            {status && <span className={`status is-${status}`}>{statusLabels[status]}</span>}
            {date && <time dateTime={date}>{formatDate(date)}</time>}
            {external && <span>{new URL(external).hostname}</span>}
            {tags.length > 0 && <span>{tags.join(', ')}</span>}
        </p>
    );
}
