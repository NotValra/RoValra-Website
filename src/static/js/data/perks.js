import { LINKS } from '../core/config.js';

export const PERKS = [
    {
        title: 'Open source',
        text: 'The full source code is available on GitHub for anyone to review or contribute to.',
        visual: { type: 'link', href: LINKS.github, label: 'View on GitHub' },
    },
    {
        title: 'Compatible',
        text: 'Officially supported alongside other extensions.',
        visual: { type: 'tags', items: ['RoPro', 'RoQoL'] },
    },
    {
        title: 'Fully configurable',
        text: 'Any feature can be turned off from the settings page.',
        visual: { type: 'toggles', items: ['Quick Play', { label: 'Streamer mode', robux: '12,345' }] },
    },
];
