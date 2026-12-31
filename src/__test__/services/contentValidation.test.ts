import { describe, expect, it } from "vitest";
import {
	articleDatesSchema,
	articleTagsSchema,
	relatedPathsSchema,
	contentDateSchema,
	externalUrlSchema,
} from "@/services/contentValidation";

describe("content validation", () => {
	it("normalizes article tags and limits related links to content paths", () => {
		expect(articleTagsSchema.parse([" React ", "NextJS"])).toEqual([
			"react",
			"nextjs",
		]);
		expect(articleTagsSchema.safeParse(["  "]).success).toBe(false);
		expect(
			relatedPathsSchema.parse(["/blog/rust", "/quick-notes/setup"]),
		).toHaveLength(2);
		expect(relatedPathsSchema.safeParse(["https://example.com"]).success).toBe(
			false,
		);
		expect(relatedPathsSchema.safeParse(["/projects"]).success).toBe(false);
	});
	it("accepts only valid update dates on or after publication", () => {
		const date = "2026-03-16";
		expect(articleDatesSchema.safeParse({ date }).success).toBe(true);
		for (const updatedAt of [date, "2026-04-01"]) {
			expect(articleDatesSchema.safeParse({ date, updatedAt }).success).toBe(
				true,
			);
		}
		for (const updatedAt of ["2026-03-15", "2026-04-31"]) {
			expect(articleDatesSchema.safeParse({ date, updatedAt }).success).toBe(
				false,
			);
		}
	});
	it("accepts zero-padded ISO calendar dates and rejects malformed dates", () => {
		expect(contentDateSchema.safeParse("2026-03-16").success).toBe(true);
		expect(contentDateSchema.safeParse("2026-3-16").success).toBe(false);
		expect(contentDateSchema.safeParse("2026-02-31").success).toBe(false);
	});

	it("accepts HTTP URLs and rejects non-web URLs", () => {
		expect(externalUrlSchema.safeParse("https://example.com").success).toBe(
			true,
		);
		expect(externalUrlSchema.safeParse("http://localhost:3000").success).toBe(
			true,
		);
		expect(externalUrlSchema.safeParse("javascript:alert(1)").success).toBe(
			false,
		);
	});
});
