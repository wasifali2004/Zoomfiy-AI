import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SuccessDownload } from "@/components/success-download";
import { upsertPurchase } from "@/lib/db";
import { DOWNLOADS } from "@/lib/downloads";
import { getPolarClient, getRequiredEnv } from "@/lib/polar";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type SuccessPageProps = {
	searchParams: {
		checkout_id?: string;
	};
};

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

async function getVerifiedCheckout(checkoutId: string, sessionEmail: string) {
	const productId = getRequiredEnv("POLAR_PRODUCT_ID");
	const polar = getPolarClient();
	const checkout = await polar.checkouts.get({ id: checkoutId });
	const checkoutRecord = checkout as unknown as {
		status?: string;
		productId?: string | null;
		product_id?: string | null;
		customerEmail?: string | null;
		customer_email?: string | null;
		customer?: unknown;
		metadata?: unknown;
	};
	const checkoutProductId = checkoutRecord.productId ?? checkoutRecord.product_id;
	const customer = readRecord(checkoutRecord.customer);
	const metadata = readRecord(checkoutRecord.metadata);
	const checkoutEmail = readString(
		checkoutRecord.customerEmail,
		checkoutRecord.customer_email,
		customer.email,
		metadata.email,
	);
	const emailMatches =
		!checkoutEmail || checkoutEmail.toLowerCase() === sessionEmail.toLowerCase();

	if (checkoutRecord.status !== "succeeded" || checkoutProductId !== productId || !emailMatches) {
		return null;
	}

	return checkoutRecord;
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
	const checkoutId = searchParams.checkout_id;
	const session = await auth();

	if (!checkoutId || !session?.user?.id || !session.user.email) {
		redirect("/");
	}

	try {
		const checkout = await getVerifiedCheckout(checkoutId, session.user.email);

		if (!checkout) {
			redirect("/");
		}

		await upsertPurchase({
			userId: session.user.id,
			email: session.user.email,
			polarCheckoutId: checkoutId,
			plan: "pro",
			status: checkout.status ?? "succeeded",
		});
	} catch {
		redirect("/");
	}

	return <SuccessDownload downloads={DOWNLOADS} />;
}
