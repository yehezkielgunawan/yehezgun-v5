export default function JsonLd({ graph }: { graph: { "@type": string }[] }) {
	const json = JSON.stringify({
		"@context": "https://schema.org",
		"@graph": graph,
	});
	return (
		<script type="application/ld+json">{json.replace(/</g, "\\u003c")}</script>
	);
}
