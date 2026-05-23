import { prisma } from "@/lib/prisma";

type PurchaseInput = {
	userId: string;
	email: string;
	polarCheckoutId: string;
	plan: string;
	status: string;
	purchasedAt?: Date;
};

type SubscriptionInput = {
	userEmail: string;
	polarCheckoutId: string;
	status: string;
	createdAt?: Date;
};

export async function upsertPurchase({
	userId,
	email,
	polarCheckoutId,
	plan,
	status,
	purchasedAt = new Date(),
}: PurchaseInput) {
	await prisma.purchase.upsert({
		where: {
			polarCheckoutId,
		},
		create: {
			userId,
			email,
			polarCheckoutId,
			plan,
			status,
			purchasedAt,
		},
		update: {
			userId,
			email,
			plan,
			status,
			purchasedAt,
		},
	});
}

export async function upsertSubscription({
	userEmail,
	polarCheckoutId,
	status,
	createdAt = new Date(),
}: SubscriptionInput) {
	await prisma.subscription.upsert({
		where: {
			polarCheckoutId,
		},
		create: {
			userEmail,
			polarCheckoutId,
			status,
			createdAt,
		},
		update: {
			userEmail,
			status,
			createdAt,
		},
	});
}
