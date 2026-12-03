// news-image poster: copies the committed entry.png into /output unchanged.
// Node 22, standard library only, deterministic (runs twice, same bytes).
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
const dest = `${outDir.replace(/\/+$/, '')}/entry.png`;
const image = await import('node:fs/promises').then((fs) => fs.readFile(src));
await import('node:fs/promises').then((fs) => fs.mkdir(outDir, { recursive: true }));
await import('node:fs/promises').then((fs) => fs.writeFile(dest, image));
console.log(`wrote entry.png (${image.length} bytes) -> ${dest}`);
