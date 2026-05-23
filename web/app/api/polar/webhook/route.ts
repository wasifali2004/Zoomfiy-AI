import { NextResponse } from "next/server";
import { validateEvent, WebhookVerificationError } from "@polar-sh/sdk/webhooks";
import { upsertSubscription } from "@/lib/db";
import { getRequiredEnv } from "@/lib/polar";

export const runtime = "nodejs";

function readRecord(value: unknown) {
	return typeof value === "object" && value !== null
		? (value as Record<string, unknown>)
		: {};
}

function readString(...values: unknown[]) {
	for (const value of values) {
		if (typeof value === "string" && value.length > 0) {
			return value;
		}
	}

	return undefined;
}

async function storeWebhookRecord(eventType: string, data: unknown) {
	const record = readRecord(data);
	const customer = readRecord(record.customer);
	const metadata = readRecord(record.metadata);
	const checkout = readRecord(record.checkout);
	const email = readString(
		record.customerEmail,
		record.customer_email,
		customer.email,
		metadata.email,
		metadata.userEmail,
	);
	const checkoutId = readString(
		record.checkoutId,
		record.checkout_id,
		checkout.id,
		metadata.checkoutId,
		metadata.polar_checkout_id,
		record.id,
	);
	const status = readString(record.status) ?? eventType;

	if (!email || !checkoutId) {
		console.warn("[polar-webhook] missing email or checkout id", eventType);
		return;
	}

	await upsertSubscription({
		userEmail: email,
		polarCheckoutId: checkoutId,
		status,
	});
}

export async function POST(request: Request) {
	const webhookSecret = getRequiredEnv("POLAR_WEBHOOK_SECRET");
	const body = await request.text();
	const headers = Object.fromEntries(request.headers.entries());

	try {
		const event = validateEvent(body, headers, webhookSecret);

		if (event.type === "order.paid" || event.type === "subscription.created") {
			await storeWebhookRecord(event.type, event.data);
		}

		return NextResponse.json({ received: true });
	} catch (error) {
		if (error instanceof WebhookVerificationError) {
			return new NextResponse("Invalid webhook signature", { status: 400 });
		}

		console.error("[polar-webhook]", error);
		return new NextResponse("Invalid webhook payload", { status: 400 });
	}
}
