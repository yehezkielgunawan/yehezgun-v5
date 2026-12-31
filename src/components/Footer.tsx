import Link from "next/link";
import { footerMenuList } from "@/constants/footerMenuList";

const Footer = () => {
	return (
		<footer className="footer container mx-auto mt-12 mb-16 gap-6 text-base-content lg:max-w-5xl">
			<hr className="w-full border-[0.5px] border-neutral-content" />
			<div className="flex w-full flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
				<nav className="flex flex-wrap items-center gap-4 md:gap-8">
					{footerMenuList.map((menu) => (
						<Link
							key={menu.title}
							href={menu.url}
							{...(menu.isExternal
								? { target: "_blank", rel: "noreferrer" }
								: {})}
							className="link link-hover font-semibold"
						>
							{menu.title}
						</Link>
					))}
					<a href="/feed.xml" className="link link-hover font-semibold">
						RSS feed
					</a>
				</nav>
				<a
					href="https://yehezgun.com"
					target="_blank"
					className="link link-hover"
					rel="noreferrer"
				>
					© {new Date().getFullYear()} | Yehezgun
				</a>
			</div>
		</footer>
	);
};

export default Footer;
