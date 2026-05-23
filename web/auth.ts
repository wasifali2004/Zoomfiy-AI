import { SupabaseAdapter } from "@auth/supabase-adapter";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

function readEnv(...names: string[]) {
	for (const name of names) {
		const value = process.env[name];

		if (value) {
			return value;
		}
	}

	return undefined;
}

function deriveSupabaseUrlFromConnectionString() {
	const connectionString = process.env.SUPABASE_CONNECTION_STRING;

	if (!connectionString) {
		return undefined;
	}

	try {
		const parsed = new URL(connectionString);
		const username = decodeURIComponent(parsed.username);
		const projectRef = username.startsWith("postgres.")
			? username.replace("postgres.", "")
			: undefined;

		return projectRef ? `https://${projectRef}.supabase.co` : undefined;
	} catch {
		return undefined;
	}
}

const supabaseUrl =
	readEnv("SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL") ??
	deriveSupabaseUrlFromConnectionString();
const supabaseSecret = readEnv("SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_SECRET");
const googleClientId = readEnv("AUTH_GOOGLE_ID", "GOOGLE_CLIENT_ID", "OAUTH_CLIENT_ID");
const googleClientSecret = readEnv(
	"AUTH_GOOGLE_SECRET",
	"GOOGLE_CLIENT_SECRET",
	"OAUTH_CLIENT_SECRET",
);

const adapter =
	supabaseUrl && supabaseSecret
		? SupabaseAdapter({
				url: supabaseUrl,
				secret: supabaseSecret,
			})
		: undefined;

if (!adapter) {
	console.warn(
		"[auth] SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required for the Supabase Auth.js adapter.",
	);
}

if (!googleClientId || !googleClientSecret) {
	console.warn("[auth] Google OAuth credentials are missing.");
}

export const { handlers, auth, signIn, signOut } = NextAuth({
	trustHost: true,
	adapter,
	providers: [
		Google({
			clientId: googleClientId ?? "",
			clientSecret: googleClientSecret ?? "",
		}),
	],
	session: {
		strategy: adapter ? "database" : "jwt",
	},
	callbacks: {
		session({ session, token, user }) {
			const userId = user?.id ?? token?.sub;

			if (session.user && userId) {
				session.user.id = userId;
			}

			return session;
		},
	},
});
