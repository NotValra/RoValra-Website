import { escapeHtml } from '../core/dom.js';

const VISUALS = {
    price: (v) => `
        <div class="perk__price">
            <p class="perk__price-tag">
                <span class="perk__price-value accent">${escapeHtml(v.value)}</span>
                <span class="perk__price-unit">${escapeHtml(v.unit)}</span>
            </p>
            <ul class="perk__crossed" aria-label="Not included">${v.crossed.map((item) => `
                <li><i class="fa-solid fa-xmark" aria-hidden="true"></i><s>${escapeHtml(item)}</s></li>`).join('')}
            </ul>
        </div>`,
    link: (v) => `
        <a class="perk__link" href="${escapeHtml(v.href)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(v.label)} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>`,
    tags: (v) => `
        <ul class="perk__tags">${v.items.map((item) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i>${escapeHtml(item)}</li>`).join('')}</ul>`,
    toggles: (v) => `
        <ul class="perk__toggles" aria-hidden="true">${v.items.map((item, i) => {
            const { label, robux } = typeof item === 'string' ? { label: item } : item;
            return `
            <li><span class="perk__toggle-label">${escapeHtml(label)}${robux ? robuxBalance(robux) : ''}</span><span class="perk__switch${i === 0 ? ' is-on' : ''}"></span></li>`;
        }).join('')}
        </ul>`,
};

const ROBUX_ICON = `<span class="perk__robux-icon">R$</span>`;

function robuxBalance(amount) {
    return `
        <span class="perk__robux">${ROBUX_ICON}
            <span class="perk__robux-value">
                <span class="perk__robux-amount">${escapeHtml(amount)}</span>
                <span class="perk__robux-hidden">Hidden</span>
            </span>
        </span>`;
}

export function renderPerks(root, perks) {
    if (!root) return;
    root.innerHTML = perks.map((perk, index) => {
        const visual = perk.visual ? VISUALS[perk.visual.type]?.(perk.visual) ?? '' : '';
        return `
        <article class="perk perk--${perk.layout || 'default'} reveal" data-reveal-delay="${index * 70}">
            <div class="perk__body">
                <h3>${escapeHtml(perk.title)}</h3>
                <p>${escapeHtml(perk.text)}</p>
            </div>
            ${visual}
        </article>`;
    }).join('');
}
