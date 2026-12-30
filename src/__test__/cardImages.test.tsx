import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import BlogCard from "@/components/BlogCard";
import ProjectCard from "@/components/ProjectCard";

vi.mock("next/image", () => vi.importActual("next/image"));

it("keeps blog covers responsive and defers card images", () => {
	render(
		<>
			<BlogCard
				slug="post"
				title="Post"
				category="Web"
				date="2025-01-01"
				coverImg="/cover.png"
			/>
			<ProjectCard
				name="Project"
				url="https://example.com"
				description="Demo"
				projectIcon="/logo.svg"
				stacks={["nextjs"]}
			/>
		</>,
	);
	const images = screen.getAllByRole("img");
	expect(
		screen.getAllByRole("heading").map((heading) => heading.tagName),
	).toEqual(["H2", "H3"]);
	expect(images).toHaveLength(3);
	for (const image of images) expect(image).toHaveAttribute("loading", "lazy");
	expect(screen.getByAltText("blog-cover")).toHaveAttribute(
		"sizes",
		expect.stringContaining("440px"),
	);
});
