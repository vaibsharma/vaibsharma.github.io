// Only these languages are bundled. Add more here when a post needs them.
import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import go from 'highlight.js/lib/languages/go';
import java from 'highlight.js/lib/languages/java';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import python from 'highlight.js/lib/languages/python';
import sql from 'highlight.js/lib/languages/sql';
import yaml from 'highlight.js/lib/languages/yaml';

const languages = { bash, go, java, javascript, json, python, sql, yaml };
Object.keys(languages).forEach((name) => hljs.registerLanguage(name, languages[name]));

// Returns escaped HTML, or null if the language isn't bundled.
export default function highlight(code, language) {
    return language && hljs.getLanguage(language) ? hljs.highlight(code, { language }).value : null;
}
