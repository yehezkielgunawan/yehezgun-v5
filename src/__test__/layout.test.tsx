import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import RootLayout from "@/app/layout";

// Mock the dependencies
vi.mock("next/font/google", () => ({
	Plus_Jakarta_Sans: () => ({
		className: "mocked-font-class",
		subsets: ["latin"],
	}),
}));

vi.mock("@/context/ThemeProvider", () => ({
	ThemeProvider: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="theme-provider-mock">{children}</div>
	),
}));

vi.mock("next/script", () => ({
	__esModule: true,
	// biome-ignore lint/suspicious/noExplicitAny: Mock component needs any for props
	default: (props: any) => <div data-testid="next-script-mock" {...props} />,
}));

vi.mock("@/services/metadata", () => ({
	metadataContent: vi.fn().mockReturnValue({
		title: "Mocked Title",
		description: "Mocked Description",
	}),
}));

vi.mock("./globals.css", () => ({}));

describe("RootLayout", () => {
	afterEach(() => {
		vi.unstubAllEnvs();
	});

	it("renders its children properly", () => {
		const testContent = <div data-testid="test-child">Test Content</div>;

		const { getByTestId } = render(<RootLayout>{testContent}</RootLayout>);

		// Verify child content is rendered
		expect(getByTestId("test-child")).toBeInTheDocument();
		// Verify it's wrapped in the mocked ThemeProvider
		expect(getByTestId("theme-provider-mock")).toBeInTheDocument();
	});

	it("loads Hez Track once in production", () => {
		vi.stubEnv("NODE_ENV", "production");
		const { getByTestId } = render(
			<RootLayout>
				<div>Test Content</div>
			</RootLayout>,
		);

		const scriptElement = getByTestId("next-script-mock");
		expect(scriptElement).toBeInTheDocument();
		expect(scriptElement).toHaveAttribute(
			"data-site",
			"7b24c3e9-e063-47f6-a13b-675c3b024c5a",
		);
		expect(scriptElement).toHaveAttribute(
			"src",
			"https://hez-track.yehezgun.com/tracker.js",
		);
		expect(scriptElement).toHaveAttribute("defer");
	});
});
