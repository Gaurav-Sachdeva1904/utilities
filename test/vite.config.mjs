// Bundles the tests so they can import the packages' TypeScript sources.
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const at = path => fileURLToPath(new URL(path, import.meta.url));
const aliases = ['interface', 'components', 'constants', 'hooks', 'styles', 'utils'];

export default defineConfig({
    root: at('..'),
    logLevel: 'warn',
    resolve: {
        alias: aliases.map(name => ({
            find: new RegExp(`^@${name}/`),
            replacement: at(`../packages/ui/src/${name}/`),
        })),
    },
    build: {
        ssr: true,
        outDir: '.cache/unit-tests',
        emptyOutDir: true,
        rollupOptions: {
            input: Object.fromEntries(
                readdirSync(at('.'))
                    .filter(file => /\.test\.tsx?$/.test(file))
                    .map(file => [file.replace(/\.tsx?$/, ''), at(file)]),
            ),
            output: { entryFileNames: '[name].mjs' },
        },
    },
});
