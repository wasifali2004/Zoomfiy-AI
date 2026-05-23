"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type FadeUpProps = {
	children: ReactNode;
	className?: string;
	delay?: number;
};

const easing = [0.22, 1, 0.36, 1] as const;

export function FadeUp({ children, className, delay = 0 }: FadeUpProps) {
	return (
		<motion.div
			className={className}
			initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
			whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
			viewport={{ once: true, margin: "-80px" }}
			transition={{ duration: 0.7, ease: easing, delay }}
		>
			{children}
		</motion.div>
	);
}

export function Stagger({
	children,
	className,
	delay = 0,
}: {
	children: ReactNode;
	className?: string;
	delay?: number;
}) {
	return (
		<motion.div
			className={className}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, margin: "-90px" }}
			variants={{
				hidden: {},
				visible: {
					transition: {
						delayChildren: delay,
						staggerChildren: 0.08,
					},
				},
			}}
		>
			{children}
		</motion.div>
	);
}

export function StaggerItem({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<motion.div
			className={className}
			variants={{
				hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
				visible: {
					opacity: 1,
					y: 0,
					filter: "blur(0px)",
					transition: { duration: 0.65, ease: easing },
				},
			}}
		>
			{children}
		</motion.div>
	);
}
