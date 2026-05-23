"use client";

import { AnimatePresence, motion } from "framer-motion";
import { signIn } from "next-auth/react";
import { BrandWord } from "@/components/brand-word";

type SignInModalProps = {
	open: boolean;
	intent: "signin" | "checkout";
	onClose: () => void;
};

function GoogleLogo() {
	return (
		<svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
			<path
				fill="#4285F4"
				d="M21.6 12.23c0-.77-.07-1.51-.2-2.23H12v4.21h5.38a4.6 4.6 0 0 1-1.99 3.02v2.51h3.22c1.88-1.73 2.99-4.28 2.99-7.51z"
			/>
			<path
				fill="#34A853"
				d="M12 22c2.7 0 4.96-.9 6.61-2.43l-3.22-2.51c-.89.6-2.03.95-3.39.95-2.61 0-4.82-1.76-5.61-4.13H3.06v2.59A9.99 9.99 0 0 0 12 22z"
			/>
			<path
				fill="#FBBC05"
				d="M6.39 13.88A6.01 6.01 0 0 1 6.07 12c0-.65.11-1.28.32-1.88V7.53H3.06A9.99 9.99 0 0 0 2 12c0 1.61.39 3.14 1.06 4.47l3.33-2.59z"
			/>
			<path
				fill="#EA4335"
				d="M12 5.99c1.47 0 2.79.51 3.82 1.5l2.86-2.86C16.95 3.01 14.7 2 12 2a9.99 9.99 0 0 0-8.94 5.53l3.33 2.59C7.18 7.75 9.39 5.99 12 5.99z"
			/>
		</svg>
	);
}

export function SignInModal({ open, intent, onClose }: SignInModalProps) {
	async function continueWithGoogle() {
		if (intent === "checkout") {
			window.sessionStorage.setItem("zoomify-pending-checkout", "1");
		}

		await signIn("google", { callbackUrl: window.location.href });
	}

	return (
		<AnimatePresence>
			{open ? (
				<motion.div
					className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-5 backdrop-blur-sm"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					onClick={onClose}
				>
					<motion.div
						className="relative w-full max-w-md rounded-xl border border-line bg-paper p-6 text-ink shadow-soft"
						initial={{ opacity: 0, y: 18, scale: 0.97 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 12, scale: 0.98 }}
						transition={{ duration: 0.22 }}
						onClick={(event) => event.stopPropagation()}
					>
						<button
							type="button"
							className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-line text-xl text-muted transition-colors hover:border-ink hover:text-ink"
							onClick={onClose}
							aria-label="Close sign in modal"
						>
							x
						</button>
						<div className="text-center">
							<BrandWord className="text-3xl" />
							<p className="mt-5 text-base font-semibold text-ink">Sign in to continue</p>
						</div>
						<button
							type="button"
							className="mt-7 flex min-h-12 w-full items-center justify-center gap-3 rounded-lg border border-line bg-paper px-5 py-3 text-base font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-soft"
							onClick={continueWithGoogle}
						>
							<GoogleLogo />
							Continue with Google
						</button>
						<p className="mt-4 text-center text-sm leading-6 text-muted">
							We only use your email to manage your Zoomify license
						</p>
					</motion.div>
				</motion.div>
			) : null}
		</AnimatePresence>
	);
}
