import React, { useState } from 'react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const format = ([year, month]) => `${MONTHS[month - 1]} ${year}`;

// Counts both the first and last month, as LinkedIn does.
const duration = (start, end) => {
    const months = (end[0] - start[0]) * 12 + end[1] - start[1] + 1;
    const years = Math.floor(months / 12);
    const rest = months % 12;
    return [years && `${years}y`, rest && `${rest}m`].filter(Boolean).join(' ');
};

export default function Trace({ roles }) {
    const [open, setOpen] = useState({ [roles[0].id]: true });

    const today = new Date();
    const now = [today.getFullYear(), today.getMonth() + 1];
    const first = Math.min(...roles.map((role) => role.start[0]));
    const years = now[0] - first + 1;
    const percent = (year, month) => ((year - first + month / 12) / years) * 100;

    return (
        <div className="trace" style={{ '--years': years }}>
            <div className="trace-axis" aria-hidden="true">
                <div className="trace-years">
                    {Array.from({ length: years }, (_, i) => (
                        <span key={i}>
                            <span className="century">{String(first + i).slice(0, 2)}</span>
                            {String(first + i).slice(2)}
                        </span>
                    ))}
                </div>
            </div>
            <ol>
                {roles.map((role) => {
                    const end = role.end || now;
                    const left = percent(role.start[0], role.start[1] - 1);
                    const width = percent(end[0], end[1]) - left;
                    const isOpen = !!open[role.id];
                    return (
                        <li key={role.id}>
                            <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={`role-${role.id}`}
                                onClick={() => setOpen({ ...open, [role.id]: !isOpen })}
                            >
                                <span className="trace-name">{role.name}</span>
                                <span className="trace-track" aria-hidden="true">
                                    <span
                                        className={role.end ? 'trace-bar' : 'trace-bar is-running'}
                                        style={{ left: `${left}%`, width: `${width}%` }}
                                    />
                                </span>
                                <span className="trace-duration">{duration(role.start, end)}</span>
                            </button>
                            <div className="trace-detail" id={`role-${role.id}`} hidden={!isOpen}>
                                <p className="trace-role">
                                    {role.role}
                                    <span className="meta">
                                        {format(role.start)} to {role.end ? format(role.end) : 'now'}
                                    </span>
                                </p>
                                <ul>
                                    {role.points.map((point) => <li key={point}>{point}</li>)}
                                </ul>
                                {role.link && <a href={role.link.url}>{role.link.text}</a>}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
