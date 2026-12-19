import { readdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join } from "node:path";

// CVForge rebrand script. Rewrites the Reactive Resume brand to CVForge across the
// repo, keeps the MIT license and upstream links intact, and writes the new logo
// and palette. Usage: node tooling/cvforge/rebrand.mjs [--dry]
// .github is skipped: the default GitHub token may not change workflow files.

const root = process.cwd();
const dry = process.argv.includes("--dry");

const SKIP_DIRS = new Set([".git", ".github", "node_modules", ".turbo", ".next", "dist", "build", "coverage"]);
const SKIP_FILES = new Set(["LICENSE"]);

// Keep upstream attribution links working. They point at the real project.
const A = "\u0001UPSTREAM_REPO\u0001";
const B = "\u0001UPSTREAM_DOCS\u0001";
const C = "\u0001UPSTREAM_SITE\u0001";

const protect = (text) =>
	text
		.split("github.com/reactive-resume/reactive-resume").join(A)
		.split("docs.rxresu.me").join(B)
		.split("https://rxresu.me").join(C);

const restore = (text) =>
	text
		.split(A).join("github.com/reactive-resume/reactive-resume")
		.split(B).join("docs.rxresu.me")
		.split(C).join("https://rxresu.me");

// Order matters. URLs are protected before the plain names are replaced.
const RULES = [
	["@reactive-resume/", "@cvforge/"],
	["Reactive Resume", "CVForge"],
	["Reactive-Resume", "CVForge"],
	["reactive-resume", "cvforge"],
	["reactive_resume", "cvforge"],
	["reactiveresume", "cvforge"],
	["rxresu.me", "cvforge.app"],
	["me.rxresu", "app.cvforge"],
	["rxresu", "cvforge"],
];

const brand = (text) => {
	let out = protect(text);
	for (const [from, to] of RULES) out = out.split(from).join(to);
	return restore(out);
};

async function* walk(dir) {
	const entries = await readdir(dir, { withFileTypes: true });
	for (const entry of entries) {
		if (entry.isDirectory()) {
			if (SKIP_DIRS.has(entry.name)) continue;
			yield* walk(join(dir, entry.name));
		} else if (entry.isFile()) {
			if (SKIP_FILES.has(entry.name)) continue;
			yield join(dir, entry.name);
		}
	}
}

const BINARY = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".woff", ".woff2", ".ttf", ".otf", ".pdf"]);
const changed = [];

for await (const file of walk(root)) {
	if (BINARY.has(extname(file).toLowerCase())) continue;
	let text;
	try {
		text = await readFile(file, "utf8");
	} catch {
		continue;
	}
	if (text.includes("\u0000")) continue;
	let next = brand(text);

	// The root package author becomes the fork owner.
	if (file === join(root, "package.json")) {
		next = next.replace(
			/"author": \{[^}]*\}/,
			'"author": {\n\t\t"name": "Youssef Ferri",\n\t\t"url": "https://github.com/J0L30"\n\t}',
		);
	}

	// Keep the honest credit in the README.
	if (file === join(root, "README.md") && !next.includes("Based on Reactive Resume")) {
		next = next.replace(/^(# .+\n)/, "$1\nBased on Reactive Resume by Amruth Pillai (MIT), rebranded as CVForge.\n");
	}

	if (next !== text) {
		changed.push(file);
		if (!dry) await writeFile(file, next);
	}
}

const mark = (fill, cut, dot) => `<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
<title>CVForge</title>
<rect x="16" y="16" width="480" height="480" rx="112" fill="${fill}"/>
<path d="M196 190 C170 190 152 212 152 250 C152 288 170 310 196 310" stroke="${cut}" stroke-width="34" stroke-linecap="round"/>
<path d="M262 190 L300 310 L338 190" stroke="${cut}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="372" cy="152" r="26" fill="${dot}"/>
</svg>
`;

const markSmall = (fill, cut, dot) => `<svg width="64" height="64" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
<title>CVForge</title>
<rect x="16" y="16" width="480" height="480" rx="112" fill="${fill}"/>
<path d="M196 190 C170 190 152 212 152 250 C152 288 170 310 196 310" stroke="${cut}" stroke-width="34" stroke-linecap="round"/>
<path d="M262 190 L300 310 L338 190" stroke="${cut}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="372" cy="152" r="26" fill="${dot}"/>
</svg>
`;

const assets = {
	"apps/web/public/logo/light.svg": mark("#14161A", "#FFFFFF", "#F97316"),
	"apps/web/public/logo/dark.svg": mark("#FFFFFF", "#14161A", "#F97316"),
	"apps/web/public/icon/light.svg": markSmall("#14161A", "#FFFFFF", "#F97316"),
	"apps/web/public/icon/dark.svg": markSmall("#FFFFFF", "#14161A", "#F97316"),
	"apps/web/public/favicon.svg": markSmall("#14161A", "#FFFFFF", "#F97316"),
	"apps/web/public/opengraph/logo.svg": mark("#14161A", "#FFFFFF", "#F97316"),
};

if (!dry) {
	for (const [path, svg] of Object.entries(assets)) {
		try {
			await stat(join(root, path));
			await writeFile(join(root, path), svg);
			changed.push(join(root, path));
		} catch {
			// The file does not exist in this tree. Skip it.
		}
	}

	// Forge blue accent: same contrast roles as the old green, new hue.
	const cssPath = join(root, "packages/ui/src/styles/globals.css");
	try {
		let css = await readFile(cssPath, "utf8");
		const before = css;
		css = css
			.replace("--accent: oklch(0.5 0.1 150);", "--accent: oklch(0.5 0.14 255);")
			.replace("--accent-hover: oklch(0.44 0.1 150);", "--accent-hover: oklch(0.44 0.14 255);")
			.replace("--on-accent: oklch(0.99 0.01 150);", "--on-accent: oklch(0.99 0.01 255);")
			.replace("--accent-soft: oklch(0.94 0.035 150);", "--accent-soft: oklch(0.95 0.04 255);")
			.replace("--accent-text: oklch(0.42 0.1 150);", "--accent-text: oklch(0.42 0.14 255);")
			.replace("--accent: oklch(0.74 0.12 150);", "--accent: oklch(0.74 0.12 255);")
			.replace("--accent-hover: oklch(0.8 0.12 150);", "--accent-hover: oklch(0.8 0.12 255);")
			.replace("--on-accent: oklch(0.18 0.03 150);", "--on-accent: oklch(0.18 0.03 255);")
			.replace("--accent-soft: oklch(0.3 0.05 150);", "--accent-soft: oklch(0.3 0.06 255);")
			.replace("--accent-text: oklch(0.82 0.11 150);", "--accent-text: oklch(0.82 0.11 255);");
		if (css !== before) {
			await writeFile(cssPath, css);
			changed.push(cssPath);
		}
	} catch {
		// Palettes moved. Leave the theme as it is.
	}
}

// File and folder names that carry the old brand. Imports were rewritten above, so
// the files must follow the new names.
const renamed = [];
const needsRename = (name) => /reactive[-_ ]?resume/i.test(name);

async function renameAll(dir) {
	const entries = await readdir(dir, { withFileTypes: true });
	for (const entry of entries) {
		if (SKIP_DIRS.has(entry.name)) continue;
		const full = join(dir, entry.name);
		if (entry.isDirectory()) {
			await renameAll(full);
			continue;
		}
		if (!needsRename(entry.name)) continue;
		const target = basename(full).replace(/reactive[-_ ]?resume/gi, "cvforge");
		renamed.push(full);
		if (!dry) await rename(full, join(dirname(full), target));
	}
}

if (!dry) await renameAll(root);

console.log(`${dry ? "Would change" : "Changed"} ${changed.length} files, ${dry ? "would rename" : "renamed"} ${renamed.length}`);
for (const file of renamed) console.log(`  renamed ${file.replace(root + "/", "")}`);
for (const file of changed.slice(0, 20)) console.log(`  changed ${file.replace(root + "/", "")}`);
if (changed.length > 20) console.log(`  ... and ${changed.length - 20} more`);
