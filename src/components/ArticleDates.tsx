const calendarDate = new Intl.DateTimeFormat("en-US", {
	dateStyle: "medium",
	timeZone: "UTC",
});

export default function ArticleDates({
	date,
	updatedAt,
}: {
	date: string;
	updatedAt?: string;
}) {
	return (
		<div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
			<time dateTime={date}>
				Published: {calendarDate.format(new Date(date))}
			</time>
			{updatedAt && updatedAt !== date && (
				<time dateTime={updatedAt}>
					Updated: {calendarDate.format(new Date(updatedAt))}
				</time>
			)}
		</div>
	);
}
