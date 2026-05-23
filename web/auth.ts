import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { prisma } from "@/lib/prisma";

function readEnv(...names: string[]) {
	for (const name of names) {
		const value = process.env[name];

		if (value) {
			return value;
		}
	}

	return undefined;
}

const googleClientId = readEnv("AUTH_GOOGLE_ID", "GOOGLE_CLIENT_ID", "OAUTH_CLIENT_ID");
const googleClientSecret = readEnv(
	"AUTH_GOOGLE_SECRET",
	"GOOGLE_CLIENT_SECRET",
	"OAUTH_CLIENT_SECRET",
);

if (!googleClientId || !googleClientSecret) {
	console.warn("[auth] Google OAuth credentials are missing.");
}

export const { handlers, auth, signIn, signOut } = NextAuth({
	trustHost: true,
	adapter: PrismaAdapter(prisma),
	providers: [
		Google({
			clientId: googleClientId ?? "",
			clientSecret: googleClientSecret ?? "",
		}),
	],
	session: {
		strategy: "database",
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
