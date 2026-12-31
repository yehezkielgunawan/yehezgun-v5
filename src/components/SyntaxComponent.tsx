"use client";
import clsx from "clsx";
import { useTheme } from "next-themes";
import {
	type DetailedHTMLProps,
	type HTMLAttributes,
	lazy,
	Suspense,
	useState,
} from "react";
import { BiCheckCircle } from "react-icons/bi";
import useHydrated from "./useHydrated";

const HighlightedCode = lazy(() => import("./HighlightedCode"));

const SyntaxComponent = ({
	props,
}: {
	props: DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
}) => {
	const [isCopied, setIsCopied] = useState(false);
	const childrenValue = String(props.children).replace(/\n$/, "");
	const language = props.className?.replace(/language-/, "");
	const { theme } = useTheme();
	const isClient = useHydrated();

	const handleCopyText = () => {
		navigator.clipboard.writeText(childrenValue);
		setIsCopied(true);
		setTimeout(() => {
			setIsCopied(false);
		}, 2000);
	};

	if (isClient) {
		if (!language) return <code>{childrenValue}</code>;
		// check if the parent is pre tag
		return (
			<div className="space-y-0">
				<div className="flex items-center justify-between">
					<p className="badge badge-secondary dark:badge-neutral m-0">
						{language}
					</p>
					<button
						type="button"
						onClick={handleCopyText}
						className={clsx("btn btn-info btn-xs")}
						aria-label={
							isCopied ? "Copied to clipboard" : "Copy code to clipboard"
						}
					>
						{isCopied ? <BiCheckCircle size={16} aria-hidden="true" /> : "Copy"}
					</button>
				</div>
				<Suspense fallback={<code {...props} />}>
					<HighlightedCode
						language={language}
						dark={theme === "dim"}
						code={childrenValue}
					/>
				</Suspense>
			</div>
		);
	}
	return <code {...props} />;
};

export default SyntaxComponent;
