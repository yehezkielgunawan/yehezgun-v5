import { expect, it, vi } from "vitest";
import * as playground from "@/app/media-playground/page";
import * as resume from "@/app/resume/page";

vi.mock("@/components/TweetEmbed", () => ({ default: () => null }));

it.each([
	["resume", resume],
	["media-playground", playground],
] as const)(
	"excludes /%s from indexing and overrides homepage metadata",
	(slug, page) => {
		expect(page.metadata.robots).toMatchObject({ index: false });
		expect(page.metadata.alternates).toBeNull();
		expect(page.metadata.openGraph?.url).toBe(`https://yehezgun.com/${slug}`);
	},
);
