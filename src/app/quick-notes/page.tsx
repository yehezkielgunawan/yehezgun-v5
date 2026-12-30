import type { Metadata } from "next";
import GeneralWrapper from "@/components/GeneralWrapper";
import QuickNotesWrapper from "@/components/QuickNotesWrapper";
import { metadataContent } from "@/services/metadata";
import { quickNotesList } from "@/services/quickNotes";

export const metadata: Metadata = metadataContent({
	title: "Developer Notes & Tips – Yehezkiel Gunawan",
	description:
		"Short developer notes from Yehezkiel Gunawan on React, TypeScript, GitHub Actions, and the tools he uses to build web apps.",
	slug: "quick-notes",
});

const QuickNotesPage = () => {
	return (
		<GeneralWrapper>
			<section>
				<h1>Quick Notes</h1>
				<p>A Quick Notes From What I've Figured Out.</p>
			</section>
			<section className="mt-12">
				<QuickNotesWrapper quickNotesList={quickNotesList} />
			</section>
		</GeneralWrapper>
	);
};

export default QuickNotesPage;
