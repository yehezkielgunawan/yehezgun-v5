import type { MDXComponents } from "mdx/types";
import { CustomTheme } from "@/components/CustomTheme";

export function useMDXComponents(): MDXComponents {
	return CustomTheme;
}
