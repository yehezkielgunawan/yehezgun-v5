import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ExperienceCard from "@/components/ExperienceCard";
import GeneralWrapper from "@/components/GeneralWrapper";
import JsonLd from "@/components/JsonLd";
import TrackedLink from "@/components/TrackedLink";
import { codingChallengeAccounts, socialMedias } from "@/constants/socialMedia";
import { experienceList } from "@/services/experiences";
import { metadataContent } from "@/services/metadata";
import { profileGraph } from "@/services/structuredData";

export const metadata: Metadata = metadataContent({
	title: "About Yehezkiel Gunawan – Frontend Engineer",
	description:
		"Get to know Yehezkiel Gunawan, his work as a frontend engineer, and where to find his code and professional profiles.",
	slug: "about",
});

const About = () => {
	return (
		<GeneralWrapper>
			<JsonLd graph={profileGraph} />
			<h1>✋Hello There!</h1>
			<section className="mt-8 flex flex-wrap-reverse justify-between gap-4 md:flex-nowrap">
				<p className="text-base">
					You can call me Yehez! I mostly work as a Frontend Engineer, diving
					deep into React and its ecosystem. I also share my knowledge as a
					guest lecturer at Binus University, which has been a fun way to
					connect with students and stay sharp. When I want to better understand
					something, I usually write about it on my blog or jot it down in my
					notes.
					<br /> <br />
					Outside of work, I'm into anime, manga, and attending local cosplay or
					Japanese culture events on weekends 😅. Oh, and I love portrait
					photography—I use my Sony A6400 as my go-to camera for capturing cool
					shots.
				</p>

				<Image
					src="/yehez-pic.png"
					width={500}
					height={300}
					alt="Portrait of Yehezkiel Gunawan"
					className="h-full max-w-full rounded-lg md:max-w-sm"
				/>
			</section>

			<section className="mt-4 flex flex-wrap items-center gap-4 md:mt-0 md:justify-between">
				<div className="flex items-center gap-4">
					{socialMedias.map((socialMedia) => {
						const Icon = socialMedia.icon;
						return (
							<TrackedLink
								key={socialMedia.name}
								href={socialMedia.url}
								data-tip={socialMedia.name}
								className="tooltip"
								target="_blank"
								eventName={`Click Social Media: ${socialMedia.name}`}
							>
								<Icon size={24} className="aspect-square" />
							</TrackedLink>
						);
					})}
				</div>
				<div className="flex items-center gap-4">
					{codingChallengeAccounts.map((codingChallenge) => {
						const Icon = codingChallenge.icon;
						return (
							<Link
								key={codingChallenge.name}
								href={codingChallenge.url}
								data-tip={codingChallenge.name}
								className="tooltip"
								target="_blank"
							>
								<Icon size={24} className="aspect-square" />
							</Link>
						);
					})}
				</div>
			</section>
			<hr className="mt-2" />
			<section className="mt-4">
				<h2>Work Experiences</h2>
				<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
					{experienceList.map((experience) => (
						<ExperienceCard
							key={experience.slug}
							company={experience.company}
							role={experience.role}
							startDate={experience.startDate}
							endDate={experience.endDate}
						/>
					))}
				</div>
			</section>
		</GeneralWrapper>
	);
};

export default About;
