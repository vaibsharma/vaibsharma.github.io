import React from 'react';
import { Link } from 'react-router-dom';
import useTitle from '../../Components/useTitle';

export default function NotFound() {
    useTitle('Page not found');
    return (
        <header className="page-header">
            <h1>Page not found</h1>
            <p>There's nothing at this address. Try <Link to="/">the home page</Link> or <Link to="/lab/">the Lab</Link>.</p>
        </header>
    );
}
