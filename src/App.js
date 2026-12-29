import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Link, NavLink, Redirect, Route, Switch, useLocation } from 'react-router-dom';

import entries from './Data/content.json';
import site from './Data/site.json';
import Days from './Screens/Days';
import Home from './Screens/Home';
import List from './Screens/List';
import NotFound from './Screens/NotFound';

// The Markdown renderer is large, so only entry pages load it.
const Entry = lazy(() => import('./Screens/Entry'));

const sections = Object.keys(site.sections);

function ScrollToTop() {
    const { pathname } = useLocation();
    // Braces matter: newer browsers return a promise here, which React would treat as a cleanup function.
    useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
    return null;
}

function EntryRoute({ match }) {
    const { section, slug } = match.params;
    const entry = entries.find((item) => item.section === section && item.slug === slug && !item.external);
    return entry ? <Entry entry={entry} /> : <NotFound />;
}

export default function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <a className="skip" href="#main">Skip to content</a>
            <header className="site-header">
                <Link className="site-name" to="/">{site.name}</Link>
                <nav aria-label="Main">
                    {sections.map((key) => (
                        <NavLink key={key} to={`/${key}/`}>{site.sections[key].nav || site.sections[key].title}</NavLink>
                    ))}
                    <a href="https://github.com/vaibsharma">GitHub</a>
                    <a href="https://linkedin.com/in/vaibsharma">LinkedIn</a>
                </nav>
            </header>
            <main id="main">
                <Suspense fallback={null}>
                    <Switch>
                        <Route exact path="/" component={Home} />
                        <Redirect from="/blog" to="/" />
                        <Redirect from="/reads" to="/notes/" />
                        {sections.map((key) => (
                            <Route exact key={key} path={`/${key}`} render={() => (key === 'days' ? <Days /> : <List section={key} />)} />
                        ))}
                        <Route exact path={`/:section(${sections.join('|')})/:slug`} component={EntryRoute} />
                        <Route component={NotFound} />
                    </Switch>
                </Suspense>
            </main>
        </BrowserRouter>
    );
}
