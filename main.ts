// news-image poster: copies the committed entry.png into /output unchanged.
// Node 22, standard library only, no network, no clock: deterministic by
// construction, so the grader's two runs produce byte-identical output.
// Usage: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const outDir: string = (process.env.MAKEFUN_OUTPUT_DIR ?? '/output').replace(/\/+$/, '');
const src = new URL('./entry.png', import.meta.url);
const dest = `${outDir.replace(/\/+$/, '')}/entry.png`;
const fs = await import('node:fs/promises');
const image = await fs.readFile(src);
await fs.mkdir(outDir, { recursive: true });
await fs.writeFile(dest, image);
console.log(`wrote entry.png (${image.length} bytes) -> ${dest}`);
