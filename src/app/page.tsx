import Image from "next/image";
import Link from "next/link";
import FeaturedProjectCard from "@/components/FeaturedProjectCard";
import GeneralWrapper from "@/components/GeneralWrapper";
import JsonLd from "@/components/JsonLd";
import TrackedLink from "@/components/TrackedLink";
import { featuredProjects } from "@/services/projects";
import { homeGraph } from "@/services/structuredData";

export default function Home() {
	return (
		<GeneralWrapper>
			<JsonLd graph={homeGraph} />
			<section className="flex flex-wrap-reverse items-center justify-center gap-12 md:flex-nowrap md:justify-between">
				<div className="space-y-4">
					<h1>Hello! I'm Yehez 🙌</h1>
					<p>
						Mainly work in React & Typescript Ecosystem as a frontend engineer,
						and write to remind myself about things that I discovered before.
					</p>
					<div className="flex flex-wrap items-center gap-4">
						<Link
							href="/projects"
							className="btn link-hover rounded-lg bg-base-300 font-bold"
						>
							Projects
						</Link>
						<Link
							href="/about"
							className="btn link-hover rounded-lg bg-base-300 font-bold"
						>
							About Me
						</Link>
						<TrackedLink
							href="/resume"
							className="btn link-hover rounded-lg bg-base-300 font-bold"
							eventName="Click Resume Button"
							target="_blank"
						>
							Resume
						</TrackedLink>
					</div>
				</div>
				<Image
					src="/yehez-icon.svg"
					width={240}
					height={240}
					alt="Yehezgun logo"
					priority={true}
					className="rounded-full"
				/>
			</section>

			<section className="mt-12">
				<h2>Featured Projects</h2>
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					{featuredProjects.map((project) => (
						<FeaturedProjectCard {...project} key={project.name} />
					))}
				</div>
			</section>
		</GeneralWrapper>
	);
}
