import type { Metadata } from "next";
import BlogWrapper from "@/components/BlogWrapper";
import GeneralWrapper from "@/components/GeneralWrapper";
import { blogCategories, blogList } from "@/services/blogs";
import { metadataContent } from "@/services/metadata";

export const metadata: Metadata = metadataContent({
	title: "Software Engineering Blog – Yehezkiel Gunawan",
	description:
		"Read Yehezkiel Gunawan’s articles on frontend development, testing, Rust, WebAssembly, and lessons from a career in software engineering.",
	slug: "blog",
});

const BlogPage = () => {
	return (
		<GeneralWrapper>
			<section>
				<h1>Blog</h1>
				<p>Here, I will share some of the things I learn on a daily basis.</p>
			</section>
			<section className="mt-12">
				<BlogWrapper blogList={blogList} categoryList={blogCategories()} />
			</section>
		</GeneralWrapper>
	);
};

export default BlogPage;
