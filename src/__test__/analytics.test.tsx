import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProjectCard from "@/components/ProjectCard";
import ShareButtonFlex from "@/components/ShareButtonFlex";

vi.mock("next/image", () => ({ default: () => null }));

describe("Hez Track clicks", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("tracks a click on a nested project title once", () => {
		const track = vi.fn();
		vi.stubGlobal("hezTrack", { track });
		render(
			<ProjectCard
				name="Example"
				description="Test project"
				projectIcon="/icon.png"
				stacks={[]}
				url="https://example.com"
			/>,
		);
		fireEvent.click(screen.getByText("Example"));
		expect(track).toHaveBeenCalledExactlyOnceWith("Click Project: Example");
	});

	it("tracks share clicks by button name", () => {
		const track = vi.fn();
		vi.stubGlobal("hezTrack", { track });
		render(<ShareButtonFlex title="Example" />);
		fireEvent.click(screen.getByText("Copy Link"));
		expect(track).toHaveBeenCalledExactlyOnceWith(
			"Click Share Button: Copy Link",
		);
	});

	it("still opens the share dialog when tracking is blocked", () => {
		const open = vi.fn();
		vi.stubGlobal("open", open);
		render(<ShareButtonFlex title="Example" />);
		fireEvent.click(screen.getByText("Share on Twitter (X)"));
		expect(open).toHaveBeenCalledOnce();
	});
});
