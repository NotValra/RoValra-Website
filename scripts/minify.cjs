const fs = require('fs');
const path = require('path');
const CleanCSS = require('clean-css');
const { minify: minifyHtml } = require('html-minifier-terser');

const root = process.argv[2];
if (!root) throw new Error('Usage: node scripts/minify.cjs <dir>');

const css = new CleanCSS({ level: 1, inline: false, rebase: false });

const htmlOptions = {
    collapseWhitespace: true,
    conservativeCollapse: true,
    removeComments: true,
    minifyCSS: { level: 1, inline: false, rebase: false },
    minifyJS: false,
};

function walk(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(full) : [full];
    });
}

async function main() {
    for (const file of walk(root)) {
        const ext = path.extname(file);
        if (ext !== '.html' && ext !== '.css') continue;

        const source = fs.readFileSync(file, 'utf8');
        let output;

        if (ext === '.css') {
            const result = css.minify(source);
            if (result.errors.length) throw new Error(`${file}: ${result.errors.join(', ')}`);
            output = result.styles;
        } else {
            output = await minifyHtml(source, htmlOptions);
        }

        fs.writeFileSync(file, output);
    }
}

main().catch((error) => {
    process.exitCode = 1;
    throw error;
});
