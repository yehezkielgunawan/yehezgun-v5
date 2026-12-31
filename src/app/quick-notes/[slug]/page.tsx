import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BiChevronLeft } from "react-icons/bi";
import ArticleDates from "@/components/ArticleDates";
import GeneralWrapper from "@/components/GeneralWrapper";
import JsonLd from "@/components/JsonLd";
import ShareButtonFlex from "@/components/ShareButtonFlex";
import WritingList from "@/components/WritingList";
import { loadArticle } from "@/services/articleContent";
import { metadataContent } from "@/services/metadata";
import { getQuickNoteBySlug, quickNotesList } from "@/services/quickNotes";
import { articleGraph } from "@/services/structuredData";
import { getRelated } from "@/services/writing";

type DetailQuickNoteProps = {
	params: Promise<{
		slug: string;
	}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
	return quickNotesList.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
	params,
}: DetailQuickNoteProps): Promise<Metadata> {
	const slug = (await params).slug;

	const detailNoteData = getQuickNoteBySlug(slug);
	if (!detailNoteData) notFound();

	return metadataContent({
		title: detailNoteData.title,
		type: "article",
		date: detailNoteData.date,
		updatedAt: detailNoteData.updatedAt,
		description: detailNoteData.subtitle,
		slug: `quick-notes/${slug}`,
	});
}

const SingleNotePage = async ({ params }: DetailQuickNoteProps) => {
	const { slug } = await params;
	const noteData = getQuickNoteBySlug(slug);
	if (!noteData) notFound();
	const Content = await loadArticle("quick-notes", slug);
	return (
		<GeneralWrapper>
			<JsonLd
				graph={articleGraph({
					section: "quick-notes",
					slug,
					title: noteData.title,
					description: noteData.subtitle,
					date: noteData.date,
					updatedAt: noteData.updatedAt,
				})}
			/>
			<section className="flex flex-wrap items-end justify-between gap-4">
				<div>
					<h1>{noteData.title}</h1>
					<p className="text-xl font-semibold">{noteData.subtitle}</p>
					<ArticleDates date={noteData.date} updatedAt={noteData.updatedAt} />
				</div>
				<ShareButtonFlex title={noteData.title} />
			</section>

			<hr />

			<section className="mt-8" data-article-body="true">
				<Content />
			</section>

			<WritingList
				title="Related reading"
				entries={getRelated(`/quick-notes/${slug}`)}
			/>
			<Link
				href="/quick-notes"
				className="btn btn-neutral mt-8 w-full flex-items-center rounded-lg"
			>
				<BiChevronLeft size={24} />
				Back to TIL Page
			</Link>
		</GeneralWrapper>
	);
};

export default SingleNotePage;
