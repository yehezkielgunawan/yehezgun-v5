import { metadataContent } from "@/services/metadata";

export const metadata = metadataContent({
	title: "Résumé | Yehezkiel Gunawan",
	description: "Yehezkiel Gunawan’s résumé.",
	slug: "resume",
	index: false,
});

const ResumePage = () => {
	return (
		<iframe
			src="https://drive.google.com/file/d/1qfmpSD-dMIxj78yaQBaRgQQpIPSzJ_y7/preview"
			width="640"
			height="480"
			title="Resume"
			className="h-screen w-full"
		></iframe>
	);
};

export default ResumePage;
