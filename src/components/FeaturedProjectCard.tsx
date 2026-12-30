import clsx from "clsx";
import type { Project } from "content-collections";
import Image from "next/image";
import Link from "next/link";
import { cardImageSizes } from "@/constants/imageSizes";

const FeaturedProjectCard = (project: Project) => {
	return (
		<div key={project.name} className="relative">
			<Link
				href={project.url}
				target="_blank"
				className="group"
				rel="noreferrer"
			>
				<figure className="h-52 w-full">
					<Image
						src={project.projectHero}
						width={320}
						height={320}
						alt={project.name}
						className={clsx(
							"hover:outline-secondary h-full w-full rounded-lg blur-none brightness-90 transition duration-300 hover:outline hover:blur-none md:blur-[2px]",
							project.projectHero === project.projectIcon
								? "bg-base-200 object-contain p-8"
								: "object-cover",
						)}
						sizes={cardImageSizes}
					/>

					<figcaption className="text-base-content absolute bottom-0 left-1/2 w-full -translate-x-1/2 text-center font-bold">
						{project.name}
					</figcaption>
				</figure>
			</Link>
		</div>
	);
};

export default FeaturedProjectCard;
