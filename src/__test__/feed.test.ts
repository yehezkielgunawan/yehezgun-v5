import { expect, it } from "vitest";
import { GET } from "@/app/feed.xml/route";
import { metadataContent } from "@/services/metadata";

it("publishes both collections as chronological RSS with permanent canonical links", async () => {
	const response = GET();
	expect(response.headers.get("Content-Type")).toContain("application/rss+xml");
	const xml = new DOMParser().parseFromString(
		await response.text(),
		"application/xml",
	);
	expect(xml.querySelector("parsererror")).toBeNull();
	expect(xml.querySelector("rss")?.getAttribute("version")).toBe("2.0");
	expect(xml.querySelector('[rel="self"]')?.getAttribute("href")).toBe(
		"https://yehezgun.com/feed.xml",
	);
	const items = [...xml.querySelectorAll("channel > item")];
	expect(items.map((item) => item.querySelector("link")?.textContent)).toEqual([
		"https://yehezgun.com/blog/test-blog-2",
		"https://yehezgun.com/quick-notes/quick-note-2",
		"https://yehezgun.com/blog/test-blog-1",
		"https://yehezgun.com/quick-notes/quick-note-1",
	]);
	for (const item of items) {
		expect(item.querySelector("guid")?.textContent).toBe(
			item.querySelector("link")?.textContent,
		);
	}
	expect(items[1].querySelector("description")?.textContent).toBe(
		"Subtitle for note 2",
	);
	expect(items[1].querySelector("pubDate")?.textContent).toBe(
		"Wed, 01 Feb 2023 00:00:00 GMT",
	);
	expect(items[2].querySelector("category")?.textContent).toBe("Development");
	expect(items[2].querySelector("description")?.textContent).toBe(
		"React & TypeScript <tips>",
	);
});

it("advertises the feed alongside each canonical URL", () => {
	const metadata = metadataContent({
		title: "Blog",
		description: "Posts",
		slug: "blog",
	});
	expect(metadata.alternates).toEqual({
		canonical: "https://yehezgun.com/blog",
		types: { "application/rss+xml": "https://yehezgun.com/feed.xml" },
	});
});
