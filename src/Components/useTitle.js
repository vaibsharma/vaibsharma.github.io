import { useEffect } from 'react';
import site from '../Data/site.json';

export default function useTitle(title) {
    useEffect(() => {
        document.title = title ? `${title} | ${site.name}` : site.title;
    }, [title]);
}
