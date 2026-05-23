type BrandWordProps = {
	className?: string;
};

export function BrandWord({ className = "" }: BrandWordProps) {
	return (
		<span
			className={`relative inline-flex items-baseline pb-2 font-black leading-none tracking-normal ${className}`}
			aria-label="Zoomify"
		>
			<span className="brand-word-gradient" aria-hidden="true">
				Zoomify
			</span>
			<svg
				className="absolute -bottom-0.5 left-0 h-3 w-full text-warn"
				viewBox="0 0 112 16"
				fill="none"
				aria-hidden="true"
			>
				<path
					d="M3 11C24 3.5 58 2.5 109 9"
					stroke="currentColor"
					strokeWidth="5"
					strokeLinecap="round"
				/>
			</svg>
		</span>
	);
}
