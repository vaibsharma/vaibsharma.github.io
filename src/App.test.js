import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import App from './App';

let root;

const visit = (path) => {
    window.history.pushState({}, '', path);
    root = document.body.appendChild(document.createElement('div'));
    act(() => { ReactDOM.render(<App />, root); });
};

beforeEach(() => { window.scrollTo = () => Promise.resolve(); });
afterEach(() => { ReactDOM.unmountComponentAtNode(root); document.body.innerHTML = ''; });

it('shows the career trace, with the current role open', () => {
    visit('/');
    expect(root.querySelectorAll('.trace button')).toHaveLength(6);
    expect(root.querySelector('#role-uber').hidden).toBe(false);
    expect(root.querySelector('#role-udaan').hidden).toBe(true);
});

it('opens a role when its button is clicked', () => {
    visit('/');
    const button = root.querySelector('[aria-controls="role-udaan"]');
    act(() => { button.dispatchEvent(new MouseEvent('click', { bubbles: true })); });
    expect(root.querySelector('#role-udaan').hidden).toBe(false);
});

it('sends old addresses to the new ones', () => {
    visit('/blog');
    expect(window.location.pathname).toBe('/');
    ReactDOM.unmountComponentAtNode(root);
    visit('/reads');
    expect(window.location.pathname).toBe('/notes/');
});

it('shows a not found page for unknown addresses', () => {
    visit('/lab/nope');
    expect(root.textContent).toContain('Page not found');
});

it('shows all 100 days', () => {
    visit('/days/');
    expect(root.querySelectorAll('.day')).toHaveLength(100);
    expect(root.querySelectorAll('.plan ol > li')).toHaveLength(100);
});

it('moves between pages from the menu', () => {
    visit('/');
    ['/days/', '/lab/', '/notes/'].forEach((path) => {
        const link = root.querySelector(`nav a[href="${path}"]`);
        act(() => { link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })); });
        expect(window.location.pathname).toBe(path);
        expect(root.querySelector('h1')).not.toBeNull();
    });
});
