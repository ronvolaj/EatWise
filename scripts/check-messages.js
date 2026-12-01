// Checks the translation files in messages/ (en, de, sq).
// Run: npm run check:i18n
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const LANGS = ['en', 'de', 'sq'];
const BASE = 'en';
// Texts that are the same as in English on purpose
const SAME_OK = {
    de: [
        'common_barcode',
        'common_optional',
        'meal_snack',
        'profile_imperial',
        'stats_highlights',
        'scan_barcode_name',
        'admin_role_admin',
        'admin_name'
    ],
    sq: ['common_email', 'admin_role_admin']
};

const messages = Object.fromEntries(
    LANGS.map((lang) => [lang, JSON.parse(readFileSync(`messages/${lang}.json`, 'utf8'))])
);
const keys = (lang) => Object.keys(messages[lang]).filter((key) => key !== '$schema');
const placeholders = (text) => (String(text).match(/\{\w+\}/g) ?? []).sort().join(', ');

// All source files, to find out which keys are used
function sourceFiles(dir) {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        if (name === 'paraglide') return [];
        if (statSync(path).isDirectory()) return sourceFiles(path);
        return /\.(svelte|js)$/.test(name) ? [path] : [];
    });
}
const source = sourceFiles('src')
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n');

let errors = 0;
let warnings = 0;
const error = (text) => (errors++, console.log(`  ✗ ${text}`));
const warn = (text) => (warnings++, console.log(`  ! ${text}`));

for (const lang of LANGS.filter((l) => l !== BASE)) {
    console.log(`\n${lang}.json`);
    for (const key of keys(BASE)) {
        const base = messages[BASE][key];
        const text = messages[lang][key];
        if (text === undefined) error(`${key} is missing`);
        else if (!String(text).trim()) error(`${key} is empty`);
        else if (placeholders(base) !== placeholders(text))
            error(
                `${key} has ${placeholders(text) || 'no placeholder'} instead of ${placeholders(base)}`
            );
        else if (text === base && /[a-z]{4,}/i.test(base) && !SAME_OK[lang].includes(key))
            warn(`${key} is still English: "${text}"`);
    }
    for (const key of keys(lang)) {
        if (!(key in messages[BASE])) error(`${key} is not in ${BASE}.json`);
    }
}

console.log('\nunused keys');
for (const key of keys(BASE)) {
    if (!new RegExp(`\\bm\\.${key}\\b|['"\`]${key}['"\`]`).test(source))
        warn(`${key} is not used in src/`);
}

console.log(`\n${keys(BASE).length} keys, ${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);