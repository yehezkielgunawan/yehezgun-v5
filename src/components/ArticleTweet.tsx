"use client";

import { lazy, Suspense } from "react";
import { extractTweetId } from "@/services/tweet";
import useHydrated from "./useHydrated";

const TweetEmbed = lazy(() => import("./TweetEmbed"));

export default function ArticleTweet({
	id,
	url,
}: {
	id?: string;
	url?: string;
}) {
	const tweetId = extractTweetId(id ?? url ?? "");
	const hydrated = useHydrated();
	if (!tweetId) return null;
	const link = (
		<a href={`https://x.com/i/status/${tweetId}`}>View this post on X</a>
	);
	return hydrated ? (
		<Suspense fallback={link}>
			<TweetEmbed id={tweetId} />
		</Suspense>
	) : (
		link
	);
}
