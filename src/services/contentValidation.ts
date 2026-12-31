import { z } from "zod";

export const contentDateSchema = z.iso.date();

export const articleTagsSchema = z.array(
	z.string().trim().toLowerCase().min(1),
);
export const relatedPathsSchema = z
	.array(z.string().regex(/^\/(blog|quick-notes)\/[a-z0-9-]+$/))
	.max(3);

export const articleDatesSchema = z
	.object({ date: contentDateSchema, updatedAt: contentDateSchema.optional() })
	.refine(({ date, updatedAt }) => !updatedAt || updatedAt >= date, {
		path: ["updatedAt"],
		message: "The update date cannot precede publication.",
	});

export const externalUrlSchema = z.url({
	protocol: /^https?$/,
});
