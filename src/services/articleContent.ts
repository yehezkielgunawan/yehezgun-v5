import type { MDXContent } from "mdx/types";

// Only called after the slug has matched a validated Content Collections entry.
export async function loadArticle(
	section: "blog" | "quick-notes",
	slug: string,
): Promise<MDXContent> {
	const module =
		section === "blog"
			? await import(`../../content/blogs/${slug}.mdx`)
			: await import(`../../content/quick-notes/${slug}.mdx`);
	return module.default;
}
