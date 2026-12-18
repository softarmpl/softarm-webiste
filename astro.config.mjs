// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

const SITE = 'https://softarm.pl';

// Pary PL <-> EN dla sitemapy: strona główna, listing tekstów i każdy tekst (z pola `translation`).
// Ścieżki PL i EN różnią się (/teksty/ vs /en/writing/), więc wbudowane `i18n` sitemapy ich nie sparuje.
const pairs = new Map([
    [`${SITE}/`, `${SITE}/en/`],
    [`${SITE}/teksty/`, `${SITE}/en/writing/`],
]);
const lastmod = new Map();
for (const file of readdirSync('src/content/writing/pl')) {
    const fm = readFileSync(`src/content/writing/pl/${file}`, 'utf8');
    const slug = fm.match(/^slug:\s*(.+)$/m)?.[1].trim();
    const tr = fm.match(/^translation:\s*(.+)$/m)?.[1].trim();
    const date = fm.match(/^date:\s*(.+)$/m)?.[1].trim();
    if (!slug || !tr) continue;
    pairs.set(`${SITE}/teksty/${slug}/`, `${SITE}/en/writing/${tr}/`);
    if (date) {
        lastmod.set(`${SITE}/teksty/${slug}/`, date);
        lastmod.set(`${SITE}/en/writing/${tr}/`, date);
    }
}
const reverse = new Map([...pairs].map(([pl, en]) => [en, pl]));

// https://astro.build/config
export default defineConfig({
    site: SITE,
    integrations: [
        sitemap({
            serialize(item) {
                const pl = pairs.has(item.url) ? item.url : reverse.get(item.url);
                const en = pairs.get(item.url) ?? (reverse.has(item.url) ? item.url : undefined);
                if (pl && en) {
                    item.links = [
                        { url: pl, lang: 'pl' },
                        { url: en, lang: 'en' },
                    ];
                }
                const d = lastmod.get(item.url);
                if (d) item.lastmod = new Date(d).toISOString();
                return item;
            },
        }),
    ],
    // CSS wstawiony w HTML: pierwsze malowanie nie czeka na osobne pliki .css
    build: { inlineStylesheets: 'always' },
});
