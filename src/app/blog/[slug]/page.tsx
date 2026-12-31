import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BiChevronLeft } from "react-icons/bi";
import ArticleDates from "@/components/ArticleDates";
import BlogArticleContent from "@/components/BlogArticleContent";
import ClientGiscus from "@/components/ClientGiscus";
import GeneralWrapper from "@/components/GeneralWrapper";
import JsonLd from "@/components/JsonLd";
import MermaidWrapper from "@/components/MermaidWrapper";
import ShareButtonFlex from "@/components/ShareButtonFlex";
import WritingList from "@/components/WritingList";
import { articleImageSizes } from "@/constants/imageSizes";
import { loadArticle } from "@/services/articleContent";
import { blogList, getBlogBySlug } from "@/services/blogs";
import { metadataContent } from "@/services/metadata";
import { articleGraph } from "@/services/structuredData";
import { getRelated } from "@/services/writing";

type DetailBlogProps = {
	params: Promise<{
		slug: string;
	}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
	return blogList.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
	params,
}: DetailBlogProps): Promise<Metadata> {
	const slug = (await params).slug;

	const detailBlogData = getBlogBySlug(slug);
	if (!detailBlogData) notFound();

	return metadataContent({
		title: detailBlogData.title,
		description: detailBlogData.summary,
		slug: `blog/${slug}`,
		type: "article",
		date: detailBlogData.date,
		updatedAt: detailBlogData.updatedAt,
	});
}

const SingeBlogPage = async ({ params }: DetailBlogProps) => {
	const { slug } = await params;
	const blogData = getBlogBySlug(slug);
	if (!blogData) notFound();
	const Content = await loadArticle("blog", slug);
	return (
		<GeneralWrapper>
			<JsonLd
				graph={articleGraph({
					section: "blog",
					slug,
					title: blogData.title,
					description: blogData.summary,
					date: blogData.date,
					updatedAt: blogData.updatedAt,
					coverImg: blogData.coverImg,
				})}
			/>
			<section>
				<Image
					alt={`${blogData.title} cover image`}
					src={blogData.coverImg}
					loading="eager"
					sizes={articleImageSizes}
					width={500}
					height={300}
					className="aspect-video h-auto w-full rounded-lg object-cover"
				/>
				<h1>{blogData.title}</h1>
				<div className="flex flex-wrap items-center justify-between gap-4">
					<div className="flex items-center gap-4">
						<ArticleDates date={blogData.date} updatedAt={blogData.updatedAt} />
						<span className="badge badge-neutral shadow-sm">
							{blogData.category}
						</span>
					</div>
					<ShareButtonFlex title={blogData.title} />
				</div>
			</section>
			<hr className="mt-4" />
			<BlogArticleContent key={slug}>
				<section data-article-body="true">
					<Content />
				</section>
				<MermaidWrapper />
			</BlogArticleContent>
			<WritingList
				title="Related reading"
				entries={getRelated(`/blog/${slug}`)}
			/>
			<Link
				href="/blog"
				className="btn btn-neutral mt-8 flex w-full items-center rounded-lg"
			>
				<BiChevronLeft size={24} />
				Back to Blog List Page
			</Link>
			<ClientGiscus />
		</GeneralWrapper>
	);
};

export default SingeBlogPage;
