import { z } from "zod";

export const contentDateSchema = z.iso.date();

export const articleDatesSchema = z
	.object({ date: contentDateSchema, updatedAt: contentDateSchema.optional() })
	.refine(({ date, updatedAt }) => !updatedAt || updatedAt >= date, {
		path: ["updatedAt"],
		message: "The update date cannot precede publication.",
	});

export const externalUrlSchema = z.url({
	protocol: /^https?$/,
});
