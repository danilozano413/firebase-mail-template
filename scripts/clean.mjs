// Removes the build output before a build (so deleted sources do not stay in lib/).
import { rmSync } from 'node:fs';

for (const dir of ['lib', 'test-lib']) {
    rmSync(new URL(`../${dir}`, import.meta.url), { recursive: true, force: true });
}
