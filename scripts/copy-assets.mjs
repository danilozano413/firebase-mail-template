// Copies the twig templates next to the compiled code (tsc only emits the TypeScript).
import { cpSync } from 'node:fs';

cpSync(new URL('../src/assets', import.meta.url), new URL('../lib/assets', import.meta.url), {
    recursive: true,
    filter: (source) => !source.endsWith('.DS_Store')
});
