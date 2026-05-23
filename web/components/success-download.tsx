"use client";

import confetti from "canvas-confetti";
import { useEffect } from "react";

type SuccessDownloadProps = {
	downloads: {
		windows: string;
		mac: string;
		linux: string;
	};
};

export function SuccessDownload({ downloads }: SuccessDownloadProps) {
	useEffect(() => {
		confetti({
			particleCount: 120,
			spread: 70,
			origin: { y: 0.64 },
			colors: ["#ffffff", "#f2c94c", "#8cc7ff", "#9be7b7"],
		});
	}, []);

	return (
		<main className="flex min-h-screen items-center justify-center bg-[#080808] px-6 py-16 text-white">
			<section className="w-full max-w-3xl text-center">
				<p className="mb-4 text-sm font-semibold uppercase text-white/60">
					Payment verified
				</p>
				<h1 className="mx-auto max-w-2xl text-5xl font-bold leading-[1.05] sm:text-6xl">
					You&apos;re in. Download Zoomify.
				</h1>
				<p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/70">
					Install the desktop app, record offline, and keep every export on your machine.
				</p>
				<div className="mt-10 grid gap-3 sm:grid-cols-3">
					<a
						className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-white px-6 py-3 text-base font-semibold text-[#080808] transition hover:bg-white/90"
						href={downloads.windows}
					>
						Download for Windows
					</a>
					<a
						className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
						href={downloads.mac}
					>
						Download for Mac
					</a>
					<a
						className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
						href={downloads.linux}
					>
						Download for Linux
					</a>
				</div>
			</section>
		</main>
	);
}
