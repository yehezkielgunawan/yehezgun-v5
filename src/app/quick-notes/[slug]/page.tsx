import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BiChevronLeft } from "react-icons/bi";
import ClientMDXContent from "@/components/ClientMDXContent";
import { CustomTheme } from "@/components/CustomTheme";
import GeneralWrapper from "@/components/GeneralWrapper";
import JsonLd from "@/components/JsonLd";
import ShareButtonFlex from "@/components/ShareButtonFlex";
import { metadataContent } from "@/services/metadata";
import { getQuickNoteBySlug, quickNotesList } from "@/services/quickNotes";
import { articleGraph } from "@/services/structuredData";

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
		description: detailNoteData.subtitle,
		slug: `quick-notes/${slug}`,
	});
}

const SingleNotePage = async ({ params }: DetailQuickNoteProps) => {
	const { slug } = await params;
	const noteData = getQuickNoteBySlug(slug);
	if (!noteData) notFound();
	return (
		<GeneralWrapper>
			<JsonLd
				graph={articleGraph({
					section: "quick-notes",
					slug,
					title: noteData.title,
					description: noteData.subtitle,
					date: noteData.date,
				})}
			/>
			<section className="flex flex-wrap items-end justify-between gap-4">
				<div>
					<h1>{noteData.title}</h1>
					<p className="text-xl font-semibold">{noteData.subtitle}</p>
				</div>
				<ShareButtonFlex title={noteData.title} />
			</section>

			<hr />

			<section className="mt-8">
				<ClientMDXContent
					code={noteData.mdx}
					components={CustomTheme}
					placeholder={<p>Loading content...</p>}
				/>
			</section>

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
