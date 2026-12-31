import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { JSDOM } from "jsdom";

let count = 0;
for (const [directory, route] of [
	["blogs", "blog"],
	["quick-notes", "quick-notes"],
]) {
	const files = readdirSync(`content/${directory}`, { recursive: true });
	for (const file of files.filter((name) => name.endsWith(".mdx"))) {
		const slug = file.slice(0, -4);
		const html = readFileSync(`.next/server/app/${route}/${slug}.html`, "utf8");
		const { window } = new JSDOM(html);
		const body = window.document.querySelector("[data-article-body]");
		assert.ok(body, `${file}: missing prerendered article`);
		assert.ok(
			!body.closest("[hidden]"),
			`${file}: article requires JavaScript to reveal`,
		);
		for (const node of body.querySelectorAll("script, template, [hidden]")) {
			node.remove();
		}
		assert.doesNotMatch(body.textContent, /Loading content\.\.\./, file);
		assert.ok(
			body.textContent.trim(),
			`${file}: empty article without JavaScript`,
		);
		window.close();
		count++;
	}
}
assert.ok(count > 0, "No MDX documents found");
console.log(`Verified initial HTML for ${count} articles.`);
