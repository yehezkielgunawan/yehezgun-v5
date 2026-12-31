"use client";

import clsx from "clsx";
import Image from "next/image";
import { useRef, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/plugins/counter.css";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import useHydrated from "./useHydrated";

interface ImageWithLightboxProps {
	src: string;
	alt: string;
	width?: number;
	height?: number;
	quality?: number;
	className?: string;
}

const ImageWithLightbox = ({
	src,
	alt,
	width = 1600,
	height = 900,
	quality = 75,
	className,
}: ImageWithLightboxProps) => {
	const [open, setOpen] = useState(false);
	const [isLoaded, setIsLoaded] = useState(false);
	const loading = useHydrated() && !isLoaded;
	const [hasError, setHasError] = useState(false);
	const triggerRef = useRef<HTMLButtonElement>(null);

	const handleOpen = () => setOpen(true);
	const handleClose = () => {
		setOpen(false);
		triggerRef.current?.focus();
	};

	if (hasError) {
		return (
			<a
				href={src}
				target="_blank"
				rel="noreferrer"
				className="border-base-300 text-base-content/70 hover:bg-base-200 my-4 inline-flex rounded-lg border px-4 py-3 text-sm no-underline"
			>
				Image unavailable{" "}
				<span className="ml-1 underline">(open original image)</span>
			</a>
		);
	}

	return (
		<>
			<button
				ref={triggerRef}
				type="button"
				onClick={handleOpen}
				className={clsx(
					"group focus-visible:outline-primary mx-auto my-6 block max-w-full border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4",
					className,
				)}
				aria-label={`View larger image: ${alt || "article image"}`}
			>
				<span className="relative block max-w-full">
					<Image
						src={src}
						alt={alt}
						width={width}
						height={height}
						quality={quality}
						loading="lazy"
						onLoad={() => setIsLoaded(true)}
						onError={() => setHasError(true)}
						className={clsx(
							"block h-auto w-auto max-w-full rounded-lg object-contain shadow-sm transition-shadow group-hover:shadow-md",
							loading ? "opacity-0" : "opacity-100",
						)}
						style={{ width: "auto", height: "auto", maxWidth: "100%" }}
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 960px"
					/>
					{loading && (
						<span
							className="bg-base-200 absolute inset-0 flex min-h-36 items-center justify-center rounded-lg"
							data-testid="loading-container"
							role="status"
						>
							<span
								className="h-8 w-8 animate-spin rounded-full border-4 border-neutral-200 border-t-neutral-800"
								aria-hidden="true"
							/>
							<span className="sr-only">Loading image</span>
						</span>
					)}
				</span>
			</button>
			<Lightbox
				open={open}
				close={handleClose}
				slides={[{ src, alt }]}
				plugins={[Zoom, Thumbnails, Counter]}
				zoom={{
					maxZoomPixelRatio: 3,
					zoomInMultiplier: 2,
				}}
				carousel={{ finite: true }}
				render={{
					iconNext: () => null,
					iconPrev: () => null,
				}}
			/>
		</>
	);
};

export default ImageWithLightbox;
