import { allBlogs, allQuickNotes } from "content-collections";
import { compareDatesDescending } from "@/services/formatDate";

export type WritingEntry = {
	path: string;
	title: string;
	description: string;
	date: string;
	category?: string;
	tags: string[];
	related?: string[];
};

function newestFirst(a: WritingEntry, b: WritingEntry) {
	return compareDatesDescending(a.date, b.date, a.path, b.path);
}

export const writing: WritingEntry[] = [
	...allBlogs.map((post) => ({
		path: `/blog/${post._meta.path}`,
		title: post.title,
		description: post.summary,
		date: post.date,
		category: post.category,
		tags: post.tags,
		related: post.related,
	})),
	...allQuickNotes.map((note) => ({
		path: `/quick-notes/${note._meta.path}`,
		title: note.title,
		description: note.subtitle,
		date: note.date,
		tags: note.tags,
		related: note.related,
	})),
].sort(newestFirst);

export function getRelated(path: string, entries = writing): WritingEntry[] {
	const current = entries.find((entry) => entry.path === path);
	if (!current) return [];

	const candidates = entries.filter((entry) => entry.path !== path);
	const pinned = new Set<WritingEntry>();
	for (const target of current.related ?? []) {
		const match = candidates.find((entry) => entry.path === target);
		if (match) pinned.add(match);
	}

	// A topic shared by only two articles is more informative than a broad tag.
	const scores = new Map<WritingEntry, number>();
	for (const tag of new Set(current.tags)) {
		const matches = candidates.filter((entry) => entry.tags.includes(tag));
		for (const match of matches) {
			if (!pinned.has(match)) {
				scores.set(match, (scores.get(match) ?? 0) + 1 / matches.length);
			}
		}
	}
	const ranked = [...scores]
		.sort(([a, scoreA], [b, scoreB]) => scoreB - scoreA || newestFirst(a, b))
		.map(([entry]) => entry);
	return [...pinned, ...ranked].slice(0, 3);
}
