import { Pool } from "pg";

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

type GlobalWithPool = typeof globalThis & {
	zoomifyPgPool?: Pool;
};

function shouldUseSsl(connectionString: string) {
	return !connectionString.includes("localhost") && !connectionString.includes("127.0.0.1");
}

function getPool() {
	const connectionString = process.env.SUPABASE_CONNECTION_STRING;

	if (!connectionString) {
		throw new Error("SUPABASE_CONNECTION_STRING is not configured");
	}

	const globalForPool = globalThis as GlobalWithPool;

	if (!globalForPool.zoomifyPgPool) {
		globalForPool.zoomifyPgPool = new Pool({
			connectionString,
			ssl: shouldUseSsl(connectionString) ? { rejectUnauthorized: false } : undefined,
		});
	}

	return globalForPool.zoomifyPgPool;
}

export async function upsertPurchase({
	userId,
	email,
	polarCheckoutId,
	plan,
	status,
	purchasedAt = new Date(),
}: PurchaseInput) {
	await getPool().query(
		`
			insert into purchases (user_id, email, polar_checkout_id, plan, status, purchased_at)
			values ($1, $2, $3, $4, $5, $6)
			on conflict (polar_checkout_id)
			do update set
				user_id = excluded.user_id,
				email = excluded.email,
				plan = excluded.plan,
				status = excluded.status,
				purchased_at = excluded.purchased_at
		`,
		[userId, email, polarCheckoutId, plan, status, purchasedAt],
	);
}

export async function upsertSubscription({
	userEmail,
	polarCheckoutId,
	status,
	createdAt = new Date(),
}: SubscriptionInput) {
	await getPool().query(
		`
			insert into subscriptions (user_email, polar_checkout_id, status, created_at)
			values ($1, $2, $3, $4)
			on conflict (polar_checkout_id)
			do update set
				user_email = excluded.user_email,
				status = excluded.status,
				created_at = excluded.created_at
		`,
		[userEmail, polarCheckoutId, status, createdAt],
	);
}
