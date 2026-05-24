"use client";

/* eslint-disable @next/next/no-img-element */

import { motion, useInView } from "framer-motion";
import { signOut, useSession } from "next-auth/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { BrandWord } from "@/components/brand-word";
import { FadeUp, Stagger, StaggerItem } from "@/components/fade-up";
import { SignInModal } from "@/components/sign-in-modal";
import { useTheme } from "@/components/theme-provider";

const navLinks = [
	{ label: "Why", target: "why" },
	{ label: "Features", target: "features" },
	{ label: "How", target: "how" },
	{ label: "Pricing", target: "pricing" },
	{ label: "FAQ", target: "faq" },
] as const;

const stats = [
	{ value: 4.9, suffix: "/5", label: "creator rating", decimals: 1 },
	{ value: 1200, suffix: "+", label: "paid users" },
	{ value: 20000, suffix: "+", label: "exports rendered" },
] as const;

const proofTicker = [
	"Trusted by 1,200+ creators, developers, and teams",
	"Indie hackers",
	"Developer educators",
	"Product teams",
	"Course creators",
	"Docs teams",
	"Launch videos",
] as const;

const comparisonRows = [
	{
		label: "Zoom editing",
		others: "Manual keyframes after every recording",
		zoomify: "Cursor-follow zoom while you record",
	},
	{
		label: "Workflow",
		others: "Complex timelines for simple demos",
		zoomify: "Record, tune, export",
	},
	{
		label: "Privacy",
		others: "Cloud upload required before export",
		zoomify: "Fully offline by default",
	},
	{
		label: "Install size",
		others: "Bloated editing suites",
		zoomify: "Lightweight desktop app",
	},
	{
		label: "Access",
		others: "Monthly lock-in",
		zoomify: "One-time payment for 6 months",
	},
] as const;

const bentoFeatures = [
	{
		title: "Auto-zoom finds the intent",
		copy: "Zoomify follows cursor movement and frames the action before the viewer gets lost.",
		size: "lg:col-span-7 lg:row-span-2",
		visual: "zoom",
	},
	{
		title: "Nothing leaves your machine",
		copy: "Record, edit, and render offline. Your source files stay local.",
		size: "lg:col-span-5 lg:row-span-2",
		visual: "offline",
	},
	{
		title: "Edit the zoom later",
		copy: "Change depth, timing, and position after capture.",
		size: "lg:col-span-4",
		visual: "timeline",
	},
	{
		title: "MP4 and GIF export",
		copy: "Ship videos for docs, changelogs, courses, and social clips.",
		size: "lg:col-span-4",
		visual: "formats",
	},
	{
		title: "Windows, Mac, and Linux",
		copy: "The same focused recorder across your desktop stack.",
		size: "lg:col-span-4",
		visual: "platforms",
	},
	{
		title: "Built for short work",
		copy: "Record the thing, fix the motion, publish it.",
		size: "lg:col-span-12",
		visual: "workflow",
	},
] as const;

const steps = [
	{
		title: "Record",
		copy: "Capture your app, browser, or full screen.",
		image: "/media/feature1.gif",
	},
	{
		title: "Tune",
		copy: "Adjust zoom depth and timing where it matters.",
		image: "/media/feature3.png",
	},
	{
		title: "Export",
		copy: "Render MP4 or GIF without uploading anything.",
		image: "/media/feature1.gif",
	},
] as const;

const includes = [
	"Automatic zoom and pan",
	"Editable zoom depth, timing, and position",
	"MP4 and GIF export",
	"Offline recording and rendering",
	"Windows, Mac, and Linux downloads",
	"One-time payment covers 6 months",
] as const;

const faq = [
	{
		question: "Does Zoomify work offline?",
		answer:
			"Yes. Recording, editing, and export happen on your machine. You only need the browser for purchase and download.",
	},
	{
		question: "Which platforms are supported?",
		answer:
			"Zoomify is built for Windows, Mac, and Linux. Download links appear after payment verification.",
	},
	{
		question: "What happens after payment?",
		answer:
			"Polar redirects you to a verified success page with Windows, Mac, and Linux download buttons.",
	},
	{
		question: "Can I cancel?",
		answer:
			"Zoomify is sold here as a one-time payment for 6 months of access, so there is no monthly plan to cancel.",
	},
	{
		question: "Where is my download?",
		answer:
			"The success page links to GitHub Releases. If a tab closes early, use your Polar receipt or contact support.",
	},
	{
		question: "Can I still edit the automatic zoom?",
		answer:
			"Yes. Auto-zoom gives you the first pass, then you can tune motion before exporting.",
	},
] as const;

function scrollToId(id: string) {
	document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function useScrolled() {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const update = () => setScrolled(window.scrollY > 8);
		update();
		window.addEventListener("scroll", update, { passive: true });
		return () => window.removeEventListener("scroll", update);
	}, []);

	return scrolled;
}

function useCounter(value: number, decimals = 0) {
	const ref = useRef<HTMLSpanElement>(null);
	const isInView = useInView(ref, { once: true, margin: "-80px" });
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!isInView) {
			return;
		}

		let frame = 0;
		const duration = 1200;
		const startedAt = performance.now();

		const tick = (now: number) => {
			const progress = Math.min((now - startedAt) / duration, 1);
			const eased = 1 - (1 - progress) ** 3;
			setCount(value * eased);

			if (progress < 1) {
				frame = requestAnimationFrame(tick);
			}
		};

		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [decimals, isInView, value]);

	return {
		ref,
		text: count.toLocaleString("en-US", {
			maximumFractionDigits: decimals,
			minimumFractionDigits: decimals,
		}),
	};
}

function isVideoSource(src: string) {
	return /\.(mp4|webm|mov)$/i.test(src);
}

function Logo() {
	return (
		<button
			type="button"
			onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
			className="group inline-flex items-center"
			aria-label="Back to top"
		>
			<BrandWord className="text-2xl transition-transform duration-300 group-hover:-translate-y-0.5" />
		</button>
	);
}

function CheckoutButton({
	className = "",
	wrapperClassName = "",
	variant = "dark",
	isLoading = false,
	error = "",
	onClick,
	children = "Get Zoomify",
}: {
	className?: string;
	wrapperClassName?: string;
	variant?: "dark" | "light";
	isLoading?: boolean;
	error?: string;
	onClick: () => void;
	children?: React.ReactNode;
}) {
	const colorClasses =
		variant === "light"
			? "bg-paper text-ink shadow-[0_10px_30px_rgb(var(--paper)/0.12)] hover:shadow-[0_18px_42px_rgb(var(--paper)/0.18)]"
			: "bg-ink text-paper shadow-[0_10px_30px_rgb(var(--shadow)/0.16)] hover:shadow-[0_18px_42px_rgb(var(--shadow)/0.22)]";

	return (
		<div className={`flex w-full flex-col items-stretch gap-2 sm:w-auto ${wrapperClassName}`}>
			<motion.button
				className={`group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-lg px-6 py-3 text-base font-semibold transition-shadow disabled:cursor-not-allowed disabled:opacity-60 ${colorClasses} ${className}`}
				type="button"
				onClick={onClick}
				disabled={isLoading}
				whileHover={{ scale: 1.025 }}
				whileTap={{ scale: 0.98 }}
			>
				<span className="absolute inset-0 -translate-x-full bg-paper/15 transition-transform duration-500 group-hover:translate-x-0" />
				<span className="relative">{isLoading ? "Opening checkout..." : children}</span>
			</motion.button>
			{error ? <p className="text-center text-sm text-red-700">{error}</p> : null}
		</div>
	);
}

function SecondaryButton({
	children,
	onClick,
	className = "",
}: {
	children: React.ReactNode;
	onClick: () => void;
	className?: string;
}) {
	return (
		<motion.button
			type="button"
			onClick={onClick}
			className={`${className} inline-flex min-h-12 items-center justify-center rounded-lg border border-line bg-paper px-6 py-3 text-base font-semibold text-ink transition-colors hover:border-ink hover:bg-soft`}
			whileHover={{ scale: 1.02 }}
			whileTap={{ scale: 0.98 }}
		>
			{children}
		</motion.button>
	);
}

function Stat({
	value,
	suffix,
	label,
	decimals = 0,
}: {
	value: number;
	suffix: string;
	label: string;
	decimals?: number;
}) {
	const counter = useCounter(value, decimals);

	return (
		<div className="px-4 py-2 text-center">
			<p className="text-xl font-black text-ink sm:text-2xl">
				<span ref={counter.ref}>{counter.text}</span>
				{suffix}
			</p>
			<p className="mt-1 text-xs font-semibold uppercase text-muted">{label}</p>
		</div>
	);
}

function ProductFrame({
	src,
	alt,
	label,
}: {
	src: string;
	alt: string;
	label?: string;
}) {
	const isVideo = isVideoSource(src);

	return (
		<motion.div
			className="mx-auto max-w-6xl overflow-hidden rounded-xl border border-line bg-paper p-3 shadow-soft"
			whileHover={{ y: -4 }}
			transition={{ duration: 0.25 }}
		>
			<div className="mb-3 flex items-center justify-between border-b border-line pb-3">
				<div className="flex gap-1.5">
					<span className="h-2.5 w-2.5 rounded-full bg-[#d95f59]" />
					<span className="h-2.5 w-2.5 rounded-full bg-[#e6b85c]" />
					<span className="h-2.5 w-2.5 rounded-full bg-[#62a86f]" />
				</div>
				<span className="text-xs font-medium text-muted">{label || "Zoomify Editor"}</span>
			</div>
			<div className="aspect-video max-h-[720px] w-full overflow-hidden rounded-lg border border-line bg-soft">
				{isVideo ? (
					<video
						src={src}
						className="h-full w-full object-contain"
						aria-label={alt}
						autoPlay
						loop
						muted
						playsInline
						preload="metadata"
					/>
				) : (
					<img src={src} alt={alt} className="h-full w-full object-contain" />
				)}
			</div>
		</motion.div>
	);
}

function MicroVisual({ type }: { type: (typeof bentoFeatures)[number]["visual"] }) {
	if (type === "zoom") {
		return (
			<div className="relative mt-8 min-h-[230px] overflow-hidden rounded-xl border border-line bg-paper p-4">
				<div className="mb-4 flex items-center justify-between border-b border-line pb-3">
					<div className="flex gap-1.5">
						<span className="h-2.5 w-2.5 rounded-full bg-[#d95f59]" />
						<span className="h-2.5 w-2.5 rounded-full bg-[#e6b85c]" />
						<span className="h-2.5 w-2.5 rounded-full bg-[#62a86f]" />
					</div>
					<span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-muted">
						Auto focus
					</span>
				</div>
				<div className="grid gap-3 sm:grid-cols-[1fr_1.4fr]">
					<div className="space-y-3 rounded-lg border border-line bg-soft p-3">
						<div className="h-3 w-20 rounded-full bg-ink/80" />
						<div className="h-2 w-full rounded-full bg-muted/30" />
						<div className="h-2 w-2/3 rounded-full bg-muted/30" />
						<div className="mt-7 h-16 rounded-lg border border-line bg-paper" />
					</div>
					<div className="relative min-h-32 rounded-lg border-2 border-ink bg-soft p-4 shadow-soft">
						<div className="h-3 w-28 rounded-full bg-ink" />
						<div className="mt-4 grid grid-cols-2 gap-2">
							<div className="h-14 rounded-md border border-line bg-paper" />
							<div className="h-14 rounded-md border border-line bg-paper" />
						</div>
					</div>
				</div>
				<motion.div
					className="absolute bottom-12 right-20 h-4 w-4 rounded-full bg-success shadow-[0_0_0_8px_rgb(var(--success)/0.16)]"
					animate={{ x: [0, -82, -34, -112], y: [0, -48, -98, -30] }}
					transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
				/>
			</div>
		);
	}

	if (type === "offline") {
		return (
			<div className="mt-8 rounded-xl border border-line bg-paper p-4">
				<div className="flex items-center justify-between">
					<div>
						<p className="text-xs font-bold uppercase text-muted">Render path</p>
						<p className="mt-1 text-2xl font-black text-ink">0 cloud calls</p>
					</div>
					<div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-soft">
						<div className="h-6 w-7 rounded-b-md rounded-t-lg border-2 border-ink">
							<div className="-mt-3 ml-1.5 h-4 w-4 rounded-t-full border-2 border-b-0 border-ink" />
						</div>
					</div>
				</div>
				<div className="mt-5 grid grid-cols-3 gap-3">
					{["Capture", "Edit", "Export"].map((item, index) => (
						<div key={item} className="rounded-lg border border-line bg-soft p-3">
							<p className="text-xs font-bold text-muted">0{index + 1}</p>
							<p className="mt-5 text-sm font-black text-ink">{item}</p>
						</div>
					))}
				</div>
			</div>
		);
	}

	if (type === "timeline") {
		return (
			<div className="mt-8 rounded-xl border border-line bg-paper p-4">
				<div className="flex items-center justify-between">
					<span className="text-xs font-bold uppercase text-muted">Zoom track</span>
					<span className="rounded-full bg-soft px-3 py-1 text-xs font-black text-ink">1.8x</span>
				</div>
				<div className="mt-5 space-y-3">
					<div className="relative h-3 rounded-full bg-soft">
						<div className="absolute left-[18%] top-0 h-3 w-[42%] rounded-full bg-ink" />
						<div className="absolute left-[18%] top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-4 border-paper bg-success" />
						<div className="absolute left-[58%] top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-4 border-paper bg-warn" />
					</div>
					<div className="grid grid-cols-4 gap-2">
						{[72, 52, 90, 64].map((width) => (
							<div key={width} className="h-16 rounded-lg border border-line bg-soft p-3">
								<div className="h-2 rounded-full bg-muted/40" style={{ width: `${width}%` }} />
								<div className="mt-6 h-2 rounded-full bg-ink/70" style={{ width: `${Math.max(width - 24, 28)}%` }} />
							</div>
						))}
					</div>
				</div>
			</div>
		);
	}

	if (type === "formats") {
		return (
			<div className="mt-8 rounded-xl border border-line bg-paper p-4">
				<div className="grid grid-cols-2 gap-3">
					{["MP4", "GIF"].map((item) => (
						<div key={item} className="rounded-lg border border-line bg-soft p-4">
							<p className="text-2xl font-black text-ink">{item}</p>
							<div className="mt-4 h-2 rounded-full bg-muted/25">
								<div className="h-2 w-3/4 rounded-full bg-success" />
							</div>
						</div>
					))}
				</div>
				<div className="mt-4 rounded-lg border border-line bg-soft p-3">
					<div className="mb-2 flex items-center justify-between text-xs font-bold text-muted">
						<span>Export queue</span>
						<span>ready</span>
					</div>
					<div className="h-2 rounded-full bg-paper">
						<motion.div
							className="h-2 rounded-full bg-ink"
							animate={{ width: ["38%", "86%", "52%"] }}
							transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
						/>
					</div>
				</div>
			</div>
		);
	}

	if (type === "platforms") {
		return (
			<div className="mt-8 grid grid-cols-3 gap-3">
				{["Win", "Mac", "Linux"].map((item) => (
					<div key={item} className="rounded-xl border border-line bg-paper p-4">
						<div className="mb-7 h-10 rounded-lg bg-soft ring-1 ring-line" />
						<p className="text-sm font-black text-ink">{item}</p>
					</div>
				))}
			</div>
		);
	}

	return (
		<div className="mt-8 rounded-xl border border-line bg-paper p-4">
			<div className="grid gap-3 sm:grid-cols-3">
				{["Capture", "Focus", "Publish"].map((item, index) => (
					<div key={item} className="rounded-lg border border-line bg-soft p-4">
						<p className="text-xs font-bold text-muted">0{index + 1}</p>
						<p className="mt-8 text-lg font-black text-ink">{item}</p>
					</div>
				))}
			</div>
			<div className="mt-4 flex items-center justify-between rounded-lg bg-ink px-4 py-3 text-sm font-black text-paper">
				<span>No upload</span>
				<span>-&gt;</span>
				<span>No timeline fight</span>
				<span>-&gt;</span>
				<span>Export</span>
			</div>
		</div>
	);
}

function BentoCard({ feature }: { feature: (typeof bentoFeatures)[number] }) {
	return (
		<motion.article
			className={`${feature.size} group min-h-[320px] overflow-hidden rounded-2xl border border-line bg-soft p-6 transition-all hover:-translate-y-1 hover:border-ink/35 hover:bg-paper hover:shadow-soft`}
			whileHover={{ y: -6 }}
			transition={{ duration: 0.25 }}
		>
			<div className="flex h-full flex-col justify-between">
				<div>
					<div className="mb-5 flex h-9 w-fit items-center rounded-full border border-line bg-paper px-3 text-xs font-black uppercase text-muted transition-colors group-hover:border-ink group-hover:text-ink">
						{feature.visual}
					</div>
					<h3 className="max-w-lg text-3xl font-black leading-tight text-ink">{feature.title}</h3>
					<p className="mt-3 max-w-xl text-base leading-7 text-muted">{feature.copy}</p>
				</div>
				<MicroVisual type={feature.visual} />
			</div>
		</motion.article>
	);
}

function FaqItem({
	item,
	isOpen,
	onClick,
}: {
	item: (typeof faq)[number];
	isOpen: boolean;
	onClick: () => void;
}) {
	return (
		<motion.div
			className="border-b border-line py-5"
			whileHover={{ x: 3 }}
			transition={{ duration: 0.2 }}
		>
			<button
				type="button"
				className="flex w-full items-center justify-between gap-5 text-left"
				onClick={onClick}
				aria-expanded={isOpen}
			>
				<span className="text-lg font-semibold text-ink">{item.question}</span>
				<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-xl text-ink">
					{isOpen ? "-" : "+"}
				</span>
			</button>
			<motion.div
				initial={false}
				animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
				transition={{ duration: 0.25 }}
				className="overflow-hidden"
			>
				<p className="mt-4 max-w-3xl text-base leading-7 text-muted">{item.answer}</p>
			</motion.div>
		</motion.div>
	);
}

function StatusIcon({ kind }: { kind: "good" | "bad" }) {
	if (kind === "good") {
		return (
			<span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-success/10 text-success">
				<svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
					<path
						d="M4.5 10.4 8.2 14l7.3-8"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.4"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			</span>
		);
	}

	return (
		<span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted/10 text-muted">
			<svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
				<path
					d="m6 6 8 8M14 6l-8 8"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.4"
					strokeLinecap="round"
				/>
			</svg>
		</span>
	);
}

function ThemeToggle() {
	const { theme, toggleTheme } = useTheme();
	const isDark = theme === "dark";

	return (
		<button
			type="button"
			className="group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors duration-200 hover:border-ink hover:bg-soft"
			onClick={toggleTheme}
			aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
		>
			{isDark ? (
				<svg
					viewBox="0 0 24 24"
					className="h-5 w-5 transition-transform duration-200 ease-out group-hover:rotate-12 group-active:scale-95"
					aria-hidden="true"
				>
					<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
					<path
						d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
					/>
				</svg>
			) : (
				<svg
					viewBox="0 0 24 24"
					className="h-5 w-5 transition-transform duration-200 ease-out group-hover:-rotate-12 group-active:scale-95"
					aria-hidden="true"
				>
					<path
						d="M20 14.7A7.8 7.8 0 0 1 9.3 4a8 8 0 1 0 10.7 10.7Z"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			)}
		</button>
	);
}

function AccountMenu({
	image,
	name,
	email,
}: {
	image?: string | null;
	name?: string | null;
	email?: string | null;
}) {
	const [open, setOpen] = useState(false);
	const initial = (name?.[0] ?? email?.[0] ?? "Z").toUpperCase();

	return (
		<div className="relative">
			<button
				type="button"
				className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-line bg-soft text-sm font-bold text-ink transition-colors hover:border-ink"
				onClick={() => setOpen((current) => !current)}
				aria-label="Open account menu"
				aria-expanded={open}
			>
				{image ? (
					<img src={image} alt="" className="h-full w-full object-cover" />
				) : (
					<span>{initial}</span>
				)}
			</button>
			{open ? (
				<div className="absolute right-0 top-12 w-52 rounded-xl border border-line bg-paper p-2 text-sm shadow-soft">
					<div className="border-b border-line px-3 py-2">
						<p className="truncate font-semibold text-ink">{name ?? "Zoomify user"}</p>
						{email ? <p className="truncate text-xs text-muted">{email}</p> : null}
					</div>
					<button
						type="button"
						className="mt-2 w-full rounded-lg px-3 py-2 text-left font-semibold text-muted transition-colors hover:bg-soft hover:text-ink"
						onClick={() => setOpen(false)}
					>
						My Account
					</button>
					<button
						type="button"
						className="w-full rounded-lg px-3 py-2 text-left font-semibold text-muted transition-colors hover:bg-soft hover:text-ink"
						onClick={() => signOut({ callbackUrl: "/" })}
					>
						Sign Out
					</button>
				</div>
			) : null}
		</div>
	);
}

export function LandingPage() {
	const [openFaq, setOpenFaq] = useState(0);
	const [authModalOpen, setAuthModalOpen] = useState(false);
	const [authIntent, setAuthIntent] = useState<"signin" | "checkout">("signin");
	const [checkoutLoading, setCheckoutLoading] = useState(false);
	const [checkoutError, setCheckoutError] = useState("");
	const { data: session, status } = useSession();
	const scrolled = useScrolled();
	const isSignedIn = status === "authenticated" && Boolean(session?.user);

	const goToPricing = useCallback(() => {
		track("Get Zoomify Clicked", { target: "pricing" });
		scrollToId("pricing");
	}, []);

	const openSignIn = useCallback((intent: "signin" | "checkout") => {
		setAuthIntent(intent);
		setAuthModalOpen(true);
	}, []);

	const startCheckout = useCallback(async () => {
		if (status !== "authenticated") {
			track("Checkout Sign In Required");
			openSignIn("checkout");
			return;
		}

		setCheckoutLoading(true);
		setCheckoutError("");
		track("Checkout Started");

		try {
			const response = await fetch("/api/checkout", { method: "POST" });
			const data = (await response.json()) as { url?: string; error?: string };

			if (!response.ok || !data.url) {
				throw new Error(data.error || "Checkout is unavailable");
			}

			window.location.assign(data.url);
		} catch (checkoutError) {
			setCheckoutError(checkoutError instanceof Error ? checkoutError.message : "Checkout failed");
			setCheckoutLoading(false);
		}
	}, [openSignIn, status]);

	useEffect(() => {
		if (status !== "authenticated") {
			return;
		}

		const shouldCheckout = window.sessionStorage.getItem("zoomify-pending-checkout") === "1";

		if (!shouldCheckout) {
			return;
		}

		window.sessionStorage.removeItem("zoomify-pending-checkout");
		setAuthModalOpen(false);
		void startCheckout();
	}, [startCheckout, status]);

	return (
		<main className="bg-paper text-ink">
			<header
				className={`sticky top-0 z-40 transition-all duration-300 ${
					scrolled
						? "border-b border-line bg-paper/82 shadow-[0_10px_35px_rgb(var(--shadow)/0.06)] backdrop-blur-xl"
						: "border-b border-transparent bg-paper"
				}`}
			>
				<nav className="mx-auto grid min-h-20 w-full max-w-[1720px] grid-cols-[1fr_auto] items-center gap-4 px-6 lg:grid-cols-[minmax(180px,1fr)_auto_minmax(320px,1fr)] lg:px-10">
					<Logo />
					<div className="hidden min-w-[560px] items-center justify-center gap-2 rounded-full border border-line bg-soft p-1 text-sm font-semibold text-muted lg:flex">
						{navLinks.map((link) => (
							<button
								key={link.target}
								type="button"
								onClick={() => scrollToId(link.target)}
								className="rounded-full px-4 py-2 transition-colors hover:bg-paper hover:text-ink"
							>
								{link.label}
							</button>
						))}
					</div>
					<div className="flex items-center justify-end gap-2">
						<ThemeToggle />
						<button
							type="button"
							className="inline-flex min-h-10 items-center rounded-lg bg-ink px-4 text-sm font-semibold text-paper transition-all hover:-translate-y-0.5 hover:shadow-soft disabled:cursor-not-allowed disabled:opacity-60 sm:hidden"
							onClick={goToPricing}
						>
							Get
						</button>
						{isSignedIn ? (
							<>
								<CheckoutButton
									wrapperClassName="hidden sm:flex"
									className="min-h-10 px-4 py-2 text-sm"
									onClick={goToPricing}
								>
									Get Zoomify
								</CheckoutButton>
								<AccountMenu
									image={session?.user?.image}
									name={session?.user?.name}
									email={session?.user?.email}
								/>
							</>
						) : (
							<>
								<button
									type="button"
									className="hidden min-h-10 items-center rounded-lg border border-line bg-paper px-4 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-soft sm:inline-flex"
									onClick={() => openSignIn("signin")}
								>
									Sign In
								</button>
								<CheckoutButton
									wrapperClassName="hidden sm:flex"
									className="min-h-10 px-4 py-2 text-sm"
									onClick={goToPricing}
								>
									Get Zoomify
								</CheckoutButton>
							</>
						)}
					</div>
				</nav>
			</header>

			<section className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:pb-24 sm:pt-20">
				<Stagger className="mx-auto max-w-5xl text-center">
					<StaggerItem>
						<h1 className="text-5xl font-bold leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
							Record the screen. Let the zoom handle itself.
						</h1>
					</StaggerItem>
					<StaggerItem>
						<p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
							Zoomify follows your cursor, keeps viewers focused, and exports clean demos
							without the editing tax.
						</p>
					</StaggerItem>
					<StaggerItem>
						<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
							<CheckoutButton
								onClick={goToPricing}
							>
								Get Zoomify for $5
							</CheckoutButton>
							<SecondaryButton onClick={() => scrollToId("why")} className="w-full sm:w-auto">
								See why it is different
							</SecondaryButton>
						</div>
					</StaggerItem>
					<StaggerItem>
						<div className="mx-auto mt-8 grid max-w-2xl gap-3 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
							{stats.map((stat) => (
								<Stat key={stat.label} {...stat} />
							))}
						</div>
					</StaggerItem>
				</Stagger>

				<FadeUp className="mt-14" delay={0.16}>
					<ProductFrame
						src="/media/hero.mp4"
						alt="Zoomify recording editor showing an automatic cursor-follow zoom preview"
						label="Zoomify automatic focus preview"
					/>
				</FadeUp>
			</section>

			<section className="overflow-hidden bg-paper py-7">
				<motion.div
					className="flex w-max items-center gap-10 whitespace-nowrap text-sm font-black uppercase text-muted"
					animate={{ x: ["-50%", "0%"] }}
					transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
				>
					{[...proofTicker, ...proofTicker].map((item, index) => (
						<span key={`${item}-${index}`} className="flex items-center gap-10">
							<span>{item}</span>
							<span className="h-1.5 w-1.5 rounded-full bg-muted/40" aria-hidden="true" />
						</span>
					))}
				</motion.div>
			</section>

			<section id="why" className="py-24">
				<div className="mx-auto max-w-7xl px-5">
					<Stagger className="mx-auto max-w-3xl text-center">
						<StaggerItem>
							<p className="text-sm font-semibold uppercase text-muted">Why Zoomify</p>
						</StaggerItem>
						<StaggerItem>
							<h2 className="mt-4 text-4xl font-bold leading-tight text-ink sm:text-5xl">
								Not another screen recorder.
							</h2>
						</StaggerItem>
						<StaggerItem>
							<p className="mt-5 text-lg leading-8 text-muted">
								Most recorders capture pixels. Zoomify captures attention.
							</p>
						</StaggerItem>
					</Stagger>

					<FadeUp className="mt-14 overflow-x-auto">
						<table className="w-full min-w-[760px] border-collapse text-left">
							<thead>
								<tr className="border-b border-line text-sm uppercase text-muted">
									<th className="w-48 py-4 pr-6 font-black">What matters</th>
									<th className="py-4 pr-6 font-black">Everything else</th>
									<th className="py-4 font-black">
										<BrandWord className="text-2xl" />
									</th>
								</tr>
							</thead>
							<tbody>
								{comparisonRows.map((row) => (
									<tr key={row.label} className="border-b border-line last:border-b-0">
										<td className="py-6 pr-6 text-base font-black text-ink">{row.label}</td>
										<td className="py-6 pr-6">
											<div className="flex items-center gap-3 text-base font-semibold text-muted">
												<StatusIcon kind="bad" />
												<span>{row.others}</span>
											</div>
										</td>
										<td className="py-6">
											<div className="flex items-center gap-3 text-base font-black text-ink">
												<StatusIcon kind="good" />
												<span>{row.zoomify}</span>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</FadeUp>
				</div>
			</section>

			<section id="features" className="border-t border-line bg-paper py-24">
				<div className="mx-auto max-w-7xl px-5">
					<Stagger className="max-w-3xl">
						<StaggerItem>
							<p className="text-sm font-semibold uppercase text-muted">Features</p>
						</StaggerItem>
						<StaggerItem>
							<h2 className="mt-4 text-4xl font-bold leading-tight text-ink sm:text-5xl">
								Everything is built around focus.
							</h2>
						</StaggerItem>
						<StaggerItem>
							<p className="mt-5 text-lg leading-8 text-muted">
								A recorder, editor, and exporter for people who would rather ship than keyframe.
							</p>
						</StaggerItem>
					</Stagger>
					<Stagger className="mt-12 grid auto-rows-fr gap-5 lg:grid-cols-12">
						{bentoFeatures.map((feature) => (
							<StaggerItem key={feature.title} className={feature.size}>
								<BentoCard feature={feature} />
							</StaggerItem>
						))}
					</Stagger>
				</div>
			</section>

			<section id="how" className="border-t border-line bg-soft py-24">
				<div className="mx-auto max-w-7xl px-5">
					<Stagger className="mx-auto max-w-3xl text-center">
						<StaggerItem>
							<p className="text-sm font-semibold uppercase text-muted">How it works</p>
						</StaggerItem>
						<StaggerItem>
							<h2 className="mt-4 text-4xl font-bold leading-tight text-ink sm:text-5xl">
								Three steps, no detour.
							</h2>
						</StaggerItem>
					</Stagger>
					<Stagger className="mt-12 grid gap-5 lg:grid-cols-3">
						{steps.map((step, index) => (
							<StaggerItem key={step.title}>
								<motion.article
									className="h-full rounded-xl border border-line bg-paper p-5 shadow-[0_8px_30px_rgb(var(--shadow)/0.04)]"
									whileHover={{ y: -6 }}
								>
									<div className="mb-5 flex items-center gap-3">
										<span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-sm font-bold text-paper">
											0{index + 1}
										</span>
										<h3 className="text-2xl font-bold text-ink">{step.title}</h3>
									</div>
									<p className="mb-5 text-base leading-7 text-muted">{step.copy}</p>
									<div className="aspect-video w-full overflow-hidden rounded-lg border border-line bg-soft">
										{isVideoSource(step.image) ? (
											<video
												src={step.image}
												className="h-full w-full object-contain"
												aria-label={`${step.title} in Zoomify`}
												autoPlay
												loop
												muted
												playsInline
												preload="metadata"
											/>
										) : (
											<img
												src={step.image}
												alt={`${step.title} in Zoomify`}
												className="h-full w-full object-cover"
											/>
										)}
									</div>
								</motion.article>
							</StaggerItem>
						))}
					</Stagger>
				</div>
			</section>

			<section id="pricing" className="border-t border-line py-24">
				<div className="mx-auto max-w-7xl px-5">
					<Stagger className="mx-auto max-w-3xl text-center">
						<StaggerItem>
							<p className="text-sm font-semibold uppercase text-muted">Pricing</p>
						</StaggerItem>
						<StaggerItem>
							<h2 className="mt-4 text-4xl font-bold leading-tight text-ink sm:text-5xl">
								Five dollars. Six months.
							</h2>
						</StaggerItem>
					</Stagger>
					<FadeUp className="mx-auto mt-12 max-w-2xl">
						<motion.div
							className="relative overflow-hidden rounded-2xl border-2 border-ink bg-paper p-7 shadow-soft sm:p-9"
							whileHover={{ y: -6 }}
						>
							<div className="absolute right-6 top-6 hidden rounded-full bg-success/10 px-4 py-2 text-sm font-black text-success sm:block">
								6 months included
							</div>
							<div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
								<div>
									<div className="flex items-end gap-2">
										<BrandWord className="text-2xl" />
										<span className="pb-2 text-sm font-bold uppercase text-muted">Pro</span>
									</div>
									<div className="mt-5 flex items-end gap-2">
										<span className="text-6xl font-bold text-ink">$5</span>
										<span className="pb-2 text-lg font-medium text-muted">one-time</span>
									</div>
									<p className="mt-3 max-w-md text-base leading-7 text-muted">
										One payment covers 6 months of Zoomify access and desktop downloads.
									</p>
								</div>
								<span className="w-fit rounded-full border border-line bg-soft px-4 py-2 text-sm font-black text-ink sm:mt-14">
									Windows + Mac + Linux
								</span>
							</div>
							<ul className="mt-8 grid gap-3 sm:grid-cols-2">
								{includes.map((item) => (
									<li key={item} className="rounded-lg border border-line bg-soft px-4 py-3 text-sm font-semibold text-ink">
										{item}
									</li>
								))}
							</ul>
							<div className="mt-8">
								<CheckoutButton
									className="w-full"
									onClick={startCheckout}
									isLoading={checkoutLoading}
									error={checkoutError}
								>
									Pay with Polar
								</CheckoutButton>
								<p className="mt-3 text-center text-sm font-medium text-muted">
									Pay once, download instantly. Works on Windows, Mac, and Linux.
								</p>
							</div>
						</motion.div>
					</FadeUp>
				</div>
			</section>

			<section id="faq" className="border-t border-line bg-soft py-24">
				<div className="mx-auto max-w-4xl px-5">
					<Stagger>
						<StaggerItem>
							<p className="text-sm font-semibold uppercase text-muted">FAQ</p>
						</StaggerItem>
						<StaggerItem>
							<h2 className="mt-4 text-4xl font-bold leading-tight text-ink sm:text-5xl">
								Questions before checkout.
							</h2>
						</StaggerItem>
					</Stagger>
					<Stagger className="mt-10 rounded-xl border border-line bg-paper px-5">
						{faq.map((item, index) => (
							<StaggerItem key={item.question}>
								<FaqItem
									item={item}
									isOpen={openFaq === index}
									onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
								/>
							</StaggerItem>
						))}
					</Stagger>
				</div>
			</section>

			<section className="border-y border-line bg-soft px-5 py-20 text-ink">
				<Stagger className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
					<StaggerItem>
						<h2 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
							Start recording smarter.
						</h2>
					</StaggerItem>
					<StaggerItem>
						<CheckoutButton
							variant="dark"
							onClick={goToPricing}
						>
							Get Zoomify
						</CheckoutButton>
					</StaggerItem>
				</Stagger>
			</section>

			<footer className="border-t border-line py-14">
				<div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4">
					<div>
						<Logo />
						<p className="mt-4 max-w-xs text-sm leading-6 text-muted">
							Screen recorder with automatic zoom for demos, docs, and courses.
						</p>
					</div>
					{[
						["Product", "Why Zoomify", "Features", "How it works", "Pricing"],
						["Legal", "Terms", "Privacy", "Refund policy", "Licenses"],
						["Help", "FAQ", "Support", "GitHub Releases", "Contact"],
					].map(([title, ...links]) => (
						<div key={title}>
							<h3 className="text-sm font-bold uppercase text-ink">{title}</h3>
							<ul className="mt-4 space-y-3 text-sm text-muted">
								{links.map((link) => (
									<li key={link}>
										<button
											type="button"
											className="text-left transition-colors hover:text-ink"
											onClick={() =>
												scrollToId(
													link === "Why Zoomify"
														? "why"
														: link === "How it works"
															? "how"
															: link === "Pricing"
																? "pricing"
																: link === "FAQ"
																	? "faq"
																	: "features",
												)
											}
										>
											{link}
										</button>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</footer>

			<SignInModal
				open={authModalOpen}
				intent={authIntent}
				onClose={() => setAuthModalOpen(false)}
			/>
		</main>
	);
}
