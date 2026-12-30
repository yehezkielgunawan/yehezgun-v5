"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { FaExternalLinkAlt } from "react-icons/fa";
import TrackedLink from "@/components/TrackedLink";

type ProjectCardProps = {
	name: string;
	description: string;
	projectIcon: string;
	stacks: string[];
	url: string;
};

const ProjectCard = (props: ProjectCardProps) => {
	const { theme } = useTheme();
	return (
		<TrackedLink
			href={props.url}
			target="_blank"
			className="group no-underline transition duration-300 hover:-translate-y-0.5 hover:underline"
			eventName={`Click Project: ${props.name}`}
		>
			<div className="border-base-content flex h-full flex-col justify-between gap-4 rounded-lg border p-2 md:p-4">
				<div className="flex items-center justify-between gap-2">
					<h3 className="m-0 text-base font-bold">{props.name}</h3>
					<FaExternalLinkAlt size={12} />
				</div>
				<div className="flex items-center justify-between gap-6">
					<p className="m-0 self-start text-sm">{props.description}</p>
					<Image
						alt={`${props.name} logo`}
						src={props.projectIcon}
						width={72}
						height={72}
						className="m-0"
					/>
				</div>
				<div className="flex items-center gap-4">
					{props.stacks.map((icon) => (
						<Image
							key={icon}
							alt={`${icon} logo`}
							src={`/stacks/${theme === "dim" ? "dark" : "light"}/${icon}.svg`}
							width={32}
							height={32}
							className="m-0 aspect-square"
						/>
					))}
				</div>
			</div>
		</TrackedLink>
	);
};

export default ProjectCard;
