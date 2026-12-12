import { prefersReducedMotion } from '../core/dom.js';

const TOTAL_USERS_URL = 'https://apis.rovalra.com/v1/users/authed/total';

async function totalUsers() {
    const { total } = await fetch(TOTAL_USERS_URL).then((r) => r.json());
    if (!Number.isFinite(total)) return null;
    return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(total);
}

export async function loadStoreStats(root = document) {
    const total = await totalUsers();
    const el = root.querySelector('[data-stat="total-users"]');
    if (el && total) el.textContent = `${total}+`;
}

export function countUp(el, target, { suffix = '', duration = 1400 } = {}) {
    if (!el || !Number.isFinite(target)) return;

    const finish = () => { el.textContent = `${target}${suffix}`; };
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return finish();

    const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        let done = false;
        const start = performance.now();
        const tick = (now) => {
            if (done) return;
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        setTimeout(() => { done = true; finish(); }, duration + 100);
    }, { rootMargin: '0px 0px 15% 0px' });
    observer.observe(el);
}
