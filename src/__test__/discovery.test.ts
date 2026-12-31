import { expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

it("lists only public pages and every blog and quick note once", () => {
	const paths = [
		"/",
		"/about",
		"/blog",
		"/projects",
		"/pricelist",
		"/quick-notes",
		"/blog/test-blog-1",
		"/blog/test-blog-2",
		"/quick-notes/quick-note-1",
		"/quick-notes/quick-note-2",
	];
	expect(
		sitemap()
			.map(({ url }) => url)
			.sort(),
	).toEqual(paths.map((path) => `https://yehezgun.com${path}`).sort());
});

it("uses the latest editorial date for each article without inventing dates for static pages", () => {
	const entries = new Map(
		sitemap().map(({ url, lastModified }) => [url, lastModified]),
	);
	expect(entries.get("https://yehezgun.com/blog/test-blog-1")).toBe(
		"2023-04-07",
	);
	expect(entries.get("https://yehezgun.com/blog/test-blog-2")).toBe(
		"2023-02-01",
	);
	expect(entries.get("https://yehezgun.com/quick-notes/quick-note-1")).toBe(
		"2023-01-01",
	);
	expect(entries.get("https://yehezgun.com/quick-notes/quick-note-2")).toBe(
		"2023-03-15",
	);
	expect(entries.get("https://yehezgun.com/about")).toBeUndefined();
});

it("advertises the sitemap without adding competing crawler rules", () => {
	expect(robots()).toEqual({
		rules: [],
		sitemap: "https://yehezgun.com/sitemap.xml",
	});
});
