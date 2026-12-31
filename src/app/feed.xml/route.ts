import { authorName, feedUrl, siteOrigin } from "@/services/metadata";
import { writing, type WritingEntry } from "@/services/writing";

export const dynamic = "force-static";

function xmlText(value: string) {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;");
}

function renderItem(entry: WritingEntry) {
	const url = xmlText(`${siteOrigin}${entry.path}`);
	const categories = new Set([entry.category ?? "Quick Notes", ...entry.tags]);
	return `<item>
	<title>${xmlText(entry.title)}</title>
	<link>${url}</link>
	<guid isPermaLink="true">${url}</guid>
	<description>${xmlText(entry.description)}</description>
	<pubDate>${new Date(entry.date).toUTCString()}</pubDate>
	${[...categories].map((name) => `<category>${xmlText(name)}</category>`).join("\n\t")}
</item>`;
}

export function GET() {
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
	<title>${xmlText(authorName)} – Articles and Quick Notes</title>
	<link>${siteOrigin}/</link>
	<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
	<description>Articles and quick notes on frontend engineering, developer tools, and building web apps.</description>
	<language>en</language>
${writing.map(renderItem).join("\n")}
</channel>
</rss>`;
	return new Response(xml, {
		headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
	});
}
