import { mountLayout } from '../components/layout.js';
import { HLJS_BASE } from '../core/config.js';
import { onReady } from '../core/dom.js';

async function highlightCode() {
    const blocks = document.querySelectorAll('pre code[class*="language-"]');
    if (!blocks.length) return;

    const [{ default: hljs }, { default: lua }, { default: json }] = await Promise.all([
        import(`${HLJS_BASE}/core.min.js`),
        import(`${HLJS_BASE}/languages/lua.min.js`),
        import(`${HLJS_BASE}/languages/json.min.js`),
    ]);
    hljs.registerLanguage('lua', lua);
    hljs.registerLanguage('json', json);
    blocks.forEach((block) => hljs.highlightElement(block));
}

onReady(() => {
    mountLayout();
    highlightCode().catch(() => {});
});
