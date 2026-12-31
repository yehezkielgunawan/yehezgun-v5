import { socialMedias } from "@/constants/socialMedia";
import { authorName, siteOrigin } from "@/services/metadata";

const person = {
	"@type": "Person",
	"@id": `${siteOrigin}/about#person`,
	name: authorName,
	url: `${siteOrigin}/about`,
	jobTitle: "Frontend Engineer",
	knowsAbout: ["React", "TypeScript", "Next.js"],
	sameAs: socialMedias
		.map(({ url }) => url)
		.filter((url) => url.startsWith("https://")),
};

export const homeGraph = [
	person,
	{
		"@type": "WebSite",
		name: "YehezGun",
		url: `${siteOrigin}/`,
		author: { "@id": person["@id"] },
	},
];

export const profileGraph = [
	{ "@type": "ProfilePage", url: person.url, mainEntity: person },
];

type Article = {
	section: "blog" | "quick-notes";
	slug: string;
	title: string;
	description: string;
	date: string;
	updatedAt?: string;
	coverImg?: string;
};

export function articleGraph({
	section,
	slug,
	title,
	description,
	date,
	updatedAt,
	coverImg,
}: Article) {
	const sectionUrl = `${siteOrigin}/${section}`;
	const url = `${sectionUrl}/${slug}`;
	const trail = [
		{ name: "Home", item: `${siteOrigin}/` },
		{ name: section === "blog" ? "Blog" : "Quick Notes", item: sectionUrl },
		{ name: title, item: url },
	];
	return [
		{
			"@type": "BlogPosting",
			url,
			headline: title,
			description,
			datePublished: date,
			dateModified: updatedAt,
			image: coverImg ? new URL(coverImg, siteOrigin).href : undefined,
			author: person,
		},
		{
			"@type": "BreadcrumbList",
			itemListElement: trail.map((entry, index) => ({
				"@type": "ListItem",
				position: index + 1,
				...entry,
			})),
		},
	];
}
