import { defineCollection, defineConfig } from "@content-collections/core";
import { z } from "zod";
import {
	articleDatesSchema,
	articleTagsSchema,
	contentDateSchema,
	externalUrlSchema,
	relatedPathsSchema,
} from "./src/services/contentValidation";

/**
 * Mermaid code block language variants (handled by MermaidInit client-side):
 *   ```mermaid            -> default responsive behavior
 *   ```mermaid-overflow   -> always scroll horizontally
 *   ```mermaid-fit        -> always fit to container
 *
 * The language variants are preserved in the rendered HTML as class names
 * (e.g., "language-mermaid-overflow") which the MermaidInit component reads
 * to apply the correct CSS styling.
 */

const projects = defineCollection({
	name: "projects",
	directory: "content/projects",
	include: "**/*.mdx",
	schema: z.object({
		name: z.string(),
		description: z.string(),
		url: externalUrlSchema,
		projectIcon: z.string(),
		projectHero: z.string(),
		stacks: z.array(z.string()),
		isFeatured: z.boolean(),
		date: contentDateSchema,
		content: z.string(),
	}),
	transform: (document) => {
		const { content: _, ...metadata } = document;
		return metadata;
	},
});

const workExperiences = defineCollection({
	name: "workExperiences",
	directory: "content/work-experiences",
	include: "**/*.mdx",
	schema: z.object({
		title: z.string(),
		company: z.string(),
		startDate: contentDateSchema,
		endDate: contentDateSchema.optional(),
		content: z.string(),
	}),
	transform: (document) => {
		const { content: _, ...metadata } = document;
		return metadata;
	},
});

const blogs = defineCollection({
	name: "blogs",
	directory: "content/blogs",
	include: "**/*.mdx",
	schema: articleDatesSchema.safeExtend({
		title: z.string(),
		summary: z.string(),
		coverImg: z.string(),
		category: z.string(),
		tags: articleTagsSchema.default([]),
		related: relatedPathsSchema.optional(),
		content: z.string(),
	}),
	transform: (document) => {
		const { content: _, ...metadata } = document;
		return metadata;
	},
});

const quickNotes = defineCollection({
	name: "quickNotes",
	directory: "content/quick-notes",
	include: "**/*.mdx",
	schema: articleDatesSchema.safeExtend({
		title: z.string(),
		subtitle: z.string(),
		tags: articleTagsSchema,
		related: relatedPathsSchema.optional(),
		content: z.string(),
	}),
	transform: (document) => {
		const { content: _, ...metadata } = document;
		return metadata;
	},
});

export default defineConfig({
	content: [projects, workExperiences, blogs, quickNotes],
});
