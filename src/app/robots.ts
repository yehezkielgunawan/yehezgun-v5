import type { MetadataRoute } from "next";
import { siteOrigin } from "@/services/metadata";

export default function robots(): MetadataRoute.Robots {
	// Cloudflare supplies the crawler rules at the edge.
	return { rules: [], sitemap: `${siteOrigin}/sitemap.xml` };
}
