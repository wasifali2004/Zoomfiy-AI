"use client";

import type { BeforeSendEvent } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";

function scrubCheckoutId(event: BeforeSendEvent): BeforeSendEvent | null {
	try {
		const url = new URL(event.url, window.location.origin);

		if (url.pathname !== "/success" || !url.searchParams.has("checkout_id")) {
			return event;
		}

		url.searchParams.delete("checkout_id");

		return {
			...event,
			url: url.toString(),
		};
	} catch {
		return event;
	}
}

export function VercelAnalytics() {
	return <Analytics mode="production" beforeSend={scrubCheckoutId} />;
}
