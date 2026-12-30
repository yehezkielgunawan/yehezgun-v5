import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { ThemeProvider } from "@/context/ThemeProvider";
import { metadataContent } from "@/services/metadata";

const inter = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = metadataContent({
	title: "Yehezkiel Gunawan – Frontend Engineer & Product Builder",
	description:
		"I'm Yehezkiel Gunawan, a frontend engineer working with React, TypeScript, and Next.js. Explore my projects and read what I learned building them.",
});

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={`min-h-screen antialiased ${inter.className}`}>
				<ThemeProvider
					defaultTheme="system"
					enableSystem
					themes={["nord", "dim"]}
				>
					{children}
				</ThemeProvider>
				{process.env.NODE_ENV === "production" ? (
					<Script
						defer
						src="https://hez-track.yehezgun.com/tracker.js"
						data-site="7b24c3e9-e063-47f6-a13b-675c3b024c5a"
					/>
				) : null}
			</body>
		</html>
	);
}
