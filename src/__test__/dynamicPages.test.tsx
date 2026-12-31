import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import BlogPage, {
	dynamicParams as blogDynamicParams,
	generateMetadata as generateBlogMetadata,
	generateStaticParams as generateBlogStaticParams,
} from "@/app/blog/[slug]/page";
import QuickNotePage, {
	generateMetadata as generateQuickNoteMetadata,
	generateStaticParams as generateQuickNoteStaticParams,
	dynamicParams as quickNoteDynamicParams,
} from "@/app/quick-notes/[slug]/page";

const mocks = vi.hoisted(() => ({
	getBlogBySlug: vi.fn(),
	getQuickNoteBySlug: vi.fn(),
	notFound: vi.fn((): never => {
		throw new Error("NEXT_NOT_FOUND");
	}),
}));

vi.mock("next/navigation", () => ({
	notFound: mocks.notFound,
}));

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
	}: {
		href: string;
		children: React.ReactNode;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("@/services/blogs", () => ({
	blogList: [{ slug: "first-blog" }],
	getBlogBySlug: mocks.getBlogBySlug,
}));

vi.mock("@/services/quickNotes", () => ({
	quickNotesList: [{ slug: "first-note" }],
	getQuickNoteBySlug: mocks.getQuickNoteBySlug,
}));

vi.mock("@/components/ClientGiscus", () => ({
	default: () => null,
}));

vi.mock("@/services/articleContent", () => ({
	loadArticle: async (section: string, slug: string) => () => (
		<p>
			{section}/{slug}
		</p>
	),
}));

vi.mock("@/components/GeneralWrapper", () => ({
	default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock("@/components/MermaidWrapper", () => ({
	default: () => null,
}));

vi.mock("@/components/ShareButtonFlex", () => ({
	default: () => null,
}));

const blog = {
	title: "First Blog",
	summary: "A blog summary",
	coverImg: "/cover.png",
	date: "2026-01-01",
	category: "Testing",
};

const note = {
	title: "First Note",
	subtitle: "A note subtitle",
	date: "2026-01-01",
	tags: ["testing"],
};

describe("dynamic content routes", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("pre-generates known blog and quick-note slugs", () => {
		expect(blogDynamicParams).toBe(false);
		expect(quickNoteDynamicParams).toBe(false);
		expect(generateBlogStaticParams()).toEqual([{ slug: "first-blog" }]);
		expect(generateQuickNoteStaticParams()).toEqual([{ slug: "first-note" }]);
	});

	it("generates blog metadata from the same blog lookup as the page", async () => {
		mocks.getBlogBySlug.mockReturnValue(blog);

		await expect(
			generateBlogMetadata({
				params: Promise.resolve({ slug: "first-blog" }),
			}),
		).resolves.toMatchObject({
			title: "First Blog – Yehezkiel Gunawan",
			description: "A blog summary",
			alternates: { canonical: "https://yehezgun.com/blog/first-blog" },
			openGraph: { type: "article", title: "First Blog" },
		});
	});

	it("generates quick-note metadata from the page lookup", async () => {
		mocks.getQuickNoteBySlug.mockReturnValue(note);

		await expect(
			generateQuickNoteMetadata({
				params: Promise.resolve({ slug: "first-note" }),
			}),
		).resolves.toMatchObject({
			title: "First Note – Yehezkiel Gunawan",
			description: "A note subtitle",
			alternates: { canonical: "https://yehezgun.com/quick-notes/first-note" },
			openGraph: { type: "article", title: "First Note" },
		});
	});

	it("publishes canonical article data and ordered breadcrumbs without injecting HTML", async () => {
		const title = "Intro </script><b>example</b>";
		mocks.getBlogBySlug.mockReturnValue({ ...blog, title });
		const { container, rerender } = render(
			await BlogPage({ params: Promise.resolve({ slug: "first-blog" }) }),
		);
		const graph = () =>
			JSON.parse(
				container.querySelector('script[type="application/ld+json"]')
					?.textContent ?? "{}",
			)["@graph"];
		expect(container.querySelector("b")).toBeNull();
		const [post, breadcrumbs] = graph();
		expect(post).toMatchObject({
			"@type": "BlogPosting",
			headline: title,
			datePublished: "2026-01-01",
			image: "https://yehezgun.com/cover.png",
			author: { "@id": "https://yehezgun.com/about#person" },
			url: "https://yehezgun.com/blog/first-blog",
		});
		expect(breadcrumbs).toMatchObject({
			"@type": "BreadcrumbList",
			itemListElement: [
				{ position: 1, item: "https://yehezgun.com/" },
				{ position: 2, item: "https://yehezgun.com/blog" },
				{ position: 3, item: post.url, name: title },
			],
		});
		mocks.getQuickNoteBySlug.mockReturnValue(note);
		rerender(
			await QuickNotePage({ params: Promise.resolve({ slug: "first-note" }) }),
		);
		expect(graph()[0]).toMatchObject({
			"@type": "BlogPosting",
			description: note.subtitle,
			url: "https://yehezgun.com/quick-notes/first-note",
		});
		expect(graph()[0]).not.toHaveProperty("image");
		expect(graph()[1].itemListElement[1].name).toBe("Quick Notes");
	});

	it.each([
		[blog, mocks.getBlogBySlug, generateBlogMetadata, BlogPage],
		[note, mocks.getQuickNoteBySlug, generateQuickNoteMetadata, QuickNotePage],
	] as const)(
		"keeps Open Graph, structured data and visible dates consistent for $title",
		async (entry, lookup, metadata, page) => {
			const props = { params: Promise.resolve({ slug: "example" }) };
			lookup.mockReturnValue({ ...entry, updatedAt: "2026-02-04" });
			expect((await metadata(props)).openGraph).toMatchObject({
				publishedTime: "2026-01-01",
				modifiedTime: "2026-02-04",
			});
			const { container, rerender } = render(await page(props));
			const post = () =>
				JSON.parse(
					container.querySelector('script[type="application/ld+json"]')
						?.textContent ?? "{}",
				)["@graph"][0];
			expect(post().dateModified).toBe("2026-02-04");
			expect(
				container.querySelector('time[datetime="2026-02-04"]'),
			).toHaveTextContent(/updated/i);
			lookup.mockReturnValue(entry);
			rerender(await page(props));
			expect(post()).not.toHaveProperty("dateModified");
			expect((await metadata(props)).openGraph).not.toHaveProperty(
				"modifiedTime",
			);
			expect(screen.queryByText(/updated/i)).toBeNull();
		},
	);

	it("cross-links related posts and notes and hides empty recommendations", async () => {
		mocks.getBlogBySlug.mockReturnValue(blog);
		mocks.getQuickNoteBySlug.mockReturnValue(note);
		const { rerender } = render(
			await BlogPage({ params: Promise.resolve({ slug: "test-blog-1" }) }),
		);
		expect(
			screen.getByRole("heading", { name: "Related reading" }),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Quick Note 1" })).toHaveAttribute(
			"href",
			"/quick-notes/quick-note-1",
		);
		rerender(
			await QuickNotePage({
				params: Promise.resolve({ slug: "quick-note-1" }),
			}),
		);
		expect(screen.getByRole("link", { name: "Test Blog 1" })).toHaveAttribute(
			"href",
			"/blog/test-blog-1",
		);
		rerender(
			await BlogPage({ params: Promise.resolve({ slug: "test-blog-2" }) }),
		);
		expect(
			screen.queryByRole("heading", { name: "Related reading" }),
		).toBeNull();
	});

	it("renders a known blog and quick note", async () => {
		mocks.getBlogBySlug.mockReturnValue(blog);
		mocks.getQuickNoteBySlug.mockReturnValue(note);

		render(await BlogPage({ params: Promise.resolve({ slug: "first-blog" }) }));
		const cover = screen.getByAltText("First Blog cover image");
		expect(cover).toHaveAttribute("loading", "eager");
		expect(cover).toHaveAttribute("sizes", expect.stringContaining("896px"));
		expect(
			screen.getByRole("heading", { name: "First Blog" }),
		).toBeInTheDocument();

		render(
			await QuickNotePage({ params: Promise.resolve({ slug: "first-note" }) }),
		);
		expect(
			screen.getByRole("heading", { name: "First Note" }),
		).toBeInTheDocument();
		expect(screen.getAllByRole("heading")).toHaveLength(2);
		expect(screen.getByText("blog/first-blog")).toBeInTheDocument();
		expect(screen.getByText("quick-notes/first-note")).toBeInTheDocument();
	});

	it("returns a 404 signal for unknown blog and quick-note slugs", async () => {
		mocks.getBlogBySlug.mockReturnValue(undefined);
		mocks.getQuickNoteBySlug.mockReturnValue(undefined);

		await expect(
			generateBlogMetadata({
				params: Promise.resolve({ slug: "missing-blog" }),
			}),
		).rejects.toThrow("NEXT_NOT_FOUND");
		await expect(
			generateQuickNoteMetadata({
				params: Promise.resolve({ slug: "missing-note" }),
			}),
		).rejects.toThrow("NEXT_NOT_FOUND");
		await expect(
			BlogPage({ params: Promise.resolve({ slug: "missing-blog" }) }),
		).rejects.toThrow("NEXT_NOT_FOUND");
		await expect(
			QuickNotePage({ params: Promise.resolve({ slug: "missing-note" }) }),
		).rejects.toThrow("NEXT_NOT_FOUND");
		expect(mocks.notFound).toHaveBeenCalledTimes(4);
	});
});
