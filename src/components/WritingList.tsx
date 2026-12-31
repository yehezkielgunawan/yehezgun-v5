import Link from "next/link";
import type { WritingEntry } from "@/services/writing";

const month = new Intl.DateTimeFormat("en-US", {
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});

export default function WritingList({
	title,
	entries,
	archive,
}: {
	title: string;
	entries: WritingEntry[];
	archive?: "/blog" | "/quick-notes";
}) {
	if (!entries.length) return null;

	return (
		<section className="mt-12" aria-label={title}>
			<div className="flex flex-wrap items-baseline justify-between gap-2">
				<h2 className="m-0">{title}</h2>
				{archive && (
					<Link href={archive} className="link link-hover text-sm">
						View all
						<span className="sr-only">
							{archive === "/blog" ? " articles" : " quick notes"}
						</span>
						<span aria-hidden="true"> →</span>
					</Link>
				)}
			</div>
			<ul className="not-prose divide-base-300 border-base-300 mt-3 divide-y border-y">
				{entries.map((entry) => (
					<li
						key={entry.path}
						className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-5"
					>
						<time
							dateTime={entry.date}
							className="text-base-content/70 shrink-0 text-sm tabular-nums sm:w-20"
						>
							{month.format(new Date(entry.date))}
						</time>
						<Link
							href={entry.path}
							prefetch={false}
							className="link link-hover font-medium wrap-anywhere"
						>
							{entry.title}
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}
