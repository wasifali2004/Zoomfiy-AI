import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getBaseUrl, getPolarClient, getRequiredEnv } from "@/lib/polar";

export const runtime = "nodejs";

function getClientIp(request: Request) {
	const forwardedFor = request.headers.get("x-forwarded-for");

	if (forwardedFor) {
		return forwardedFor.split(",")[0]?.trim();
	}

	return request.headers.get("x-real-ip") ?? undefined;
}

export async function POST(request: Request) {
	try {
		const session = await auth();

		if (!session?.user?.id || !session.user.email) {
			return NextResponse.json(
				{ error: "Sign in before checkout" },
				{ status: 401 },
			);
		}

		const productId = getRequiredEnv("POLAR_PRODUCT_ID");
		const polar = getPolarClient();
		const baseUrl = getBaseUrl(new URL(request.url).origin);
		const checkout = await polar.checkouts.create({
			products: [productId],
			successUrl: `${baseUrl}/success?checkout_id={CHECKOUT_ID}`,
			returnUrl: `${baseUrl}/#pricing`,
			customerEmail: session.user.email,
			externalCustomerId: session.user.id,
			customerIpAddress: getClientIp(request),
			metadata: {
				source: "zoomify-web",
				userId: session.user.id,
				email: session.user.email,
				plan: "pro",
			},
		});

		return NextResponse.json({ url: checkout.url });
	} catch (error) {
		console.error("[polar-checkout]", error);
		return NextResponse.json(
			{ error: "Unable to create checkout session" },
			{ status: 500 },
		);
	}
}
