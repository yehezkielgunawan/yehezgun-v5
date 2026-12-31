import { expect, it } from "vitest";
import { getRelated, type WritingEntry, writing } from "@/services/writing";

const entry = (
	path: string,
	tags: string[],
	date = "2026-01-01",
): WritingEntry => ({
	path,
	tags,
	date,
	title: path,
	description: "Summary",
});

it("combines posts and notes by publication date, then path", () => {
	expect(writing.map(({ path }) => path)).toEqual([
		"/blog/test-blog-2",
		"/quick-notes/quick-note-2",
		"/blog/test-blog-1",
		"/quick-notes/quick-note-1",
	]);
});

it("prefers specific topics, then newer writing, and caps results at three", () => {
	const current = entry("/blog/rust", ["rust", "frontend"]);
	const specific = entry("/quick-notes/rust", ["rust"]);
	const recent = entry("/blog/new", ["frontend"], "2026-02-01");
	const other = entry("/blog/other", ["frontend", "frontend"]);
	const old = entry("/blog/old", ["frontend"], "2025-01-01");
	expect(
		getRelated(current.path, [old, current, other, recent, specific]),
	).toEqual([specific, recent, other]);
});

it("pins valid overrides in order and fills remaining slots without duplicates", () => {
	const first = entry("/quick-notes/setup", []);
	const second = entry("/blog/intro", ["react"]);
	const third = entry("/blog/hooks", ["react"]);
	const current = {
		...entry("/blog/start", ["react"]),
		related: [first.path, second.path, first.path],
	};
	expect(getRelated(current.path, [second, third, current, first])).toEqual([
		first,
		second,
		third,
	]);
});

it("omits unrelated content, broken references and self-links", () => {
	const current = {
		...entry("/blog/a", []),
		related: ["/blog/a", "/blog/missing"],
	};
	expect(
		getRelated(current.path, [current, entry("/blog/b", ["rust"])]),
	).toEqual([]);
});
