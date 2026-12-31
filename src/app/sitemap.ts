import type { MetadataRoute } from "next";
import { blogList } from "@/services/blogs";
import { siteOrigin } from "@/services/metadata";
import { quickNotesList } from "@/services/quickNotes";

export default function sitemap(): MetadataRoute.Sitemap {
	const paths = [
		"/",
		"/about",
		"/projects",
		"/pricelist",
		"/blog",
		"/quick-notes",
	];

	return [
		...paths.map((path) => ({ url: `${siteOrigin}${path}` })),
		...blogList.map(({ slug, date, updatedAt }) => ({
			url: `${siteOrigin}/blog/${slug}`,
			lastModified: updatedAt ?? date,
		})),
		...quickNotesList.map(({ slug, date, updatedAt }) => ({
			url: `${siteOrigin}/quick-notes/${slug}`,
			lastModified: updatedAt ?? date,
		})),
	];
}
