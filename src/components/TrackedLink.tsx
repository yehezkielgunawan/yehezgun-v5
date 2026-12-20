"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { trackEvent } from "@/services/analytics";

type TrackedLinkProps = Omit<ComponentProps<typeof Link>, "onClick"> & {
	eventName: string;
};

export default function TrackedLink({ eventName, ...props }: TrackedLinkProps) {
	return <Link {...props} onClick={() => trackEvent(eventName)} />;
}
