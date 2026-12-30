"use client";
import clsx from "clsx";
import { useState } from "react";
import BlogCard from "./BlogCard";

type BlogWrapperProps = {
	blogList: {
		slug: string;
		coverImg: string;
		date: string;
		category: string;
		title: string;
	}[];
	categoryList: string[];
};

const BlogWrapper = ({ blogList, categoryList }: BlogWrapperProps) => {
	const [searchKeyword, setSearchKeyword] = useState<string>("");
	const [selectedCategory, setSelectedCategory] = useState<string>("");

	const handleChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchKeyword(e.target.value);
	};

	const handleChangeCategory = (category: string) => {
		setSelectedCategory(category === selectedCategory ? "" : category);
	};

	return (
		<>
			<label htmlFor="blog-search" className="sr-only">
				Search Blog
			</label>
			<input
				id="blog-search"
				type="search"
				aria-label="Search Blog"
				placeholder="Search Blog..."
				className="input input-bordered w-full rounded-lg border-2"
				onChange={handleChangeSearch}
			/>
			<div className="mt-4 flex flex-wrap items-center gap-4">
				<span className="font-semibold">Category: </span>
				<div className="flex flex-wrap items-center gap-2">
					{categoryList.map((category) => (
						<button
							type="button"
							key={category}
							onClick={() => handleChangeCategory(category)}
							className={clsx(
								"btn btn-sm rounded-lg",
								selectedCategory === category ? "btn-primary" : "btn-neutral",
							)}
						>
							{category}
						</button>
					))}
				</div>
			</div>
			<div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
				{blogList
					.filter((blog) =>
						blog.title.toLowerCase().includes(searchKeyword.toLowerCase()),
					)
					.filter((blog) =>
						selectedCategory ? blog.category === selectedCategory : true,
					)
					.map((blog) => (
						<BlogCard
							key={blog.slug}
							slug={blog.slug}
							coverImg={blog.coverImg}
							date={blog.date}
							category={blog.category}
							title={blog.title}
						/>
					))}
			</div>
		</>
	);
};

export default BlogWrapper;
