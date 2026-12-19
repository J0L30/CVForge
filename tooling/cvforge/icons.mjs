import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
import pngToIco from "png-to-ico";

// Run from the repo root with sharp and png-to-ico installed beside this script.
const root = `${process.env.REPO}/apps/web/public`;
const svg = await readFile(`${root}/favicon.svg`);
const render = (size) => sharp(svg, { density: 384 }).resize(size, size).png().toBuffer();

await writeFile(`${root}/apple-touch-icon-180x180.png`, await render(180));
await writeFile(`${root}/pwa-64x64.png`, await render(64));
await writeFile(`${root}/pwa-192x192.png`, await render(192));
await writeFile(`${root}/pwa-512x512.png`, await render(512));
await writeFile(
	`${root}/maskable-icon-512x512.png`,
	await sharp({ create: { width: 512, height: 512, channels: 4, background: { r: 20, g: 22, b: 26, alpha: 1 } } })
		.composite([{ input: await render(410), gravity: "centre" }])
		.png()
		.toBuffer(),
);
await writeFile(`${root}/favicon.ico`, await pngToIco(await Promise.all([16, 32, 48].map(render))));

console.log("icons written");
