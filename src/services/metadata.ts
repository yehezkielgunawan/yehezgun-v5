import type { Metadata } from "next";

export const siteOrigin = "https://yehezgun.com";
export const feedUrl = `${siteOrigin}/feed.xml`;
export const authorName = "Yehezkiel Gunawan";

type OGImageProps = {
	title: string;
	description: string;
	slug?: string;
	type?: "website" | "article";
	date?: string;
	updatedAt?: string;
	index?: boolean;
};

const AVATAR_URL =
	"https://res.cloudinary.com/yehez/image/upload/v1646485864/yehez_avatar_transparent_swwqcq.png";

export function generateOGImage({ title, description }: OGImageProps) {
	return `https://og-image.yehezgun.com/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}&siteName=yehezgun.com&social=Twitter:%20@yehezgun&image=${encodeURIComponent(AVATAR_URL)}`;
}

export const metadataContent = ({
	title,
	description,
	slug,
	type = "website",
	date,
	updatedAt,
	index = true,
}: OGImageProps): Metadata => ({
	metadataBase: new URL(siteOrigin),
	alternates: index
		? {
				canonical: `${siteOrigin}/${slug ?? ""}`,
				types: { "application/rss+xml": feedUrl },
			}
		: null,
	robots: index ? undefined : { index: false },
	title: type === "article" ? `${title} – ${authorName}` : title,
	description,
	authors: [{ name: authorName, url: siteOrigin }],
	category: "personal",
	manifest: "/manifest.json",
	icons: {
		icon: ["/yehez-icon.svg"],
		shortcut: ["/yehez-icon.svg"],
		apple: ["/yehez-icon.svg"],
		other: {
			rel: "icon",
			url: "/yehez-icon.svg",
		},
	},
	openGraph: {
		type,
		...(type === "article" && date && { publishedTime: date }),
		...(type === "article" && updatedAt && { modifiedTime: updatedAt }),
		siteName: "YehezGun",
		url: slug ? `${siteOrigin}/${slug}` : siteOrigin,
		title,
		description,
		images: [
			{
				url: generateOGImage({
					title,
					description,
				}),
				secureUrl: generateOGImage({
					title,
					description,
				}),
				width: 1200,
				height: 630,
				alt: title,
				type: "image/png",
			},
		],
	},
	twitter: {
		title,
		description,
		card: "summary_large_image",
		site: "@yehezgun",
		creator: "@yehezgun",
		images: [
			generateOGImage({
				title,
				description,
			}),
		],
	},
});
