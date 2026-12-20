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
		...blogList.map(({ slug }) => `/blog/${slug}`),
		...quickNotesList.map(({ slug }) => `/quick-notes/${slug}`),
	];

	return paths.map((path) => ({ url: `${siteOrigin}${path}` }));
}
