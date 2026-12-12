import { renderCreators } from './creators.js';

const CONTRIBUTORS_URL = 'https://api.github.com/repos/NotValra/RoValra/contributors?per_page=100';

async function fetchContributors() {
    const res = await fetch(CONTRIBUTORS_URL, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
    const data = await res.json();
    return data.filter((c) => c.type === 'User');
}

export async function loadContributors(root) {
    if (!root) return;
    const block = root.closest('[data-contributors-block]');
    try {
        const contributors = await fetchContributors();
        if (!contributors.length) throw new Error('No contributors');
        renderCreators(root, contributors.map((c) => ({
            name: c.login,
            href: c.html_url,
            avatar: `${c.avatar_url}&s=80`,
        })));
        const count = block?.querySelector('[data-contributor-count]');
        if (count) count.textContent = contributors.length;
    } catch (error) {
        if (block) block.hidden = true;
        throw error;
    }
}
