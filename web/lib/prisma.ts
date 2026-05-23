import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as typeof globalThis & {
	zoomifyPrisma?: PrismaClient;
};

function getConnectionString() {
	const connectionString = process.env.DATABASE_URL ?? process.env.SUPABASE_CONNECTION_STRING;

	if (!connectionString) {
		throw new Error("DATABASE_URL is not configured");
	}

	return connectionString;
}

function shouldUseSsl(connectionString: string) {
	return !connectionString.includes("localhost") && !connectionString.includes("127.0.0.1");
}

const connectionString = getConnectionString();
const adapter = new PrismaPg({
	connectionString,
	ssl: shouldUseSsl(connectionString) ? { rejectUnauthorized: false } : undefined,
});

export const prisma =
	globalForPrisma.zoomifyPrisma ??
	new PrismaClient({
		adapter,
		log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
	});

if (process.env.NODE_ENV !== "production") {
	globalForPrisma.zoomifyPrisma = prisma;
}
