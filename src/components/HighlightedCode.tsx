import SyntaxHighlighter from "react-syntax-highlighter";
import {
	atomOneLight,
	nord,
} from "react-syntax-highlighter/dist/cjs/styles/hljs";

export default function HighlightedCode({
	language,
	dark,
	code,
}: {
	language: string;
	dark: boolean;
	code: string;
}) {
	return (
		<SyntaxHighlighter
			language={language}
			style={dark ? nord : atomOneLight}
			showInlineLineNumbers={false}
			className="rounded-md"
		>
			{code}
		</SyntaxHighlighter>
	);
}
