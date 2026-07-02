"use client";

import { useEffect, useState } from "react";

// Predefined static keys to avoid using raw index variable as React keys
const SEGMENT_IDS = [
	"seg0",
	"seg1",
	"seg2",
	"seg3",
	"seg4",
	"seg5",
	"seg6",
	"seg7",
];

// Predefined static bubble specs to prevent hydration mismatches between SSR and CSR
const BUBBLE_SPECS = [
	{ id: "b0", left: 12, delay: 1.2, duration: 8.5, size: 10, drift: -15 },
	{ id: "b1", left: 24, delay: 0.5, duration: 6.2, size: 18, drift: 8 },
	{ id: "b2", left: 38, delay: 2.8, duration: 9.1, size: 12, drift: -22 },
	{ id: "b3", left: 45, delay: 4.1, duration: 7.4, size: 15, drift: 14 },
	{ id: "b4", left: 56, delay: 0.1, duration: 5.3, size: 8, drift: -5 },
	{ id: "b5", left: 68, delay: 3.3, duration: 11.2, size: 20, drift: 25 },
	{ id: "b6", left: 72, delay: 1.9, duration: 6.8, size: 11, drift: -12 },
	{ id: "b7", left: 85, delay: 5.0, duration: 8.0, size: 14, drift: 19 },
	{ id: "b8", left: 93, delay: 0.8, duration: 7.1, size: 16, drift: -8 },
	{ id: "b9", left: 5, delay: 2.3, duration: 10.4, size: 9, drift: 11 },
	{ id: "b10", left: 18, delay: 3.7, duration: 6.0, size: 13, drift: -18 },
	{ id: "b11", left: 32, delay: 1.5, duration: 7.9, size: 17, drift: 5 },
	{ id: "b12", left: 50, delay: 4.8, duration: 8.7, size: 10, drift: -10 },
	{ id: "b13", left: 62, delay: 2.1, duration: 9.5, size: 15, drift: 22 },
	{ id: "b14", left: 80, delay: 0.3, duration: 5.8, size: 12, drift: -3 },
];

// Lemon Slice SVG
const LemonSlice = ({ className }: { className?: string }) => (
	<svg
		className={`h-16 w-16 select-none transition-transform duration-300 hover:rotate-45 hover:scale-125 md:h-24 md:w-24 ${className}`}
		fill="none"
		viewBox="0 0 100 100"
		xmlns="http://www.w3.org/2000/svg"
	>
		<title>Lemon Slice decoration</title>
		{/* Outer thick yellow peel */}
		<circle
			cx="50"
			cy="50"
			fill="#FBC02D"
			r="46"
			stroke="#1E293B"
			strokeWidth="3"
		/>
		{/* Inner lighter pith */}
		<circle cx="50" cy="50" fill="#FFF9C4" r="39" />
		{/* Segments */}
		{SEGMENT_IDS.map((id, i) => {
			const angle = (i * 360) / 8;
			return (
				<path
					d="M50 50 L47 16 C48.5 15 51.5 15 53 16 Z"
					fill="#FFEB3B"
					key={id}
					stroke="#1E293B"
					strokeWidth="1.5"
					transform={`rotate(${angle} 50 50)`}
				/>
			);
		})}
		{/* Small seeds */}
		<circle cx="43" cy="35" fill="#FFFDF0" r="2" />
		<circle cx="57" cy="65" fill="#FFFDF0" r="2" />
		{/* Center Pith */}
		<circle
			cx="50"
			cy="50"
			fill="#FFF9C4"
			r="6"
			stroke="#1E293B"
			strokeWidth="1.5"
		/>
	</svg>
);

// Lime Slice SVG
const LimeSlice = ({ className }: { className?: string }) => (
	<svg
		className={`h-12 w-12 select-none transition-transform duration-300 hover:-rotate-45 hover:scale-125 md:h-20 md:w-20 ${className}`}
		fill="none"
		viewBox="0 0 100 100"
		xmlns="http://www.w3.org/2000/svg"
	>
		<title>Lime Slice decoration</title>
		<circle
			cx="50"
			cy="50"
			fill="#C0CA33"
			r="46"
			stroke="#1E293B"
			strokeWidth="3"
		/>
		<circle cx="50" cy="50" fill="#F0F4C3" r="39" />
		{SEGMENT_IDS.map((id, i) => {
			const angle = (i * 360) / 8;
			return (
				<path
					d="M50 50 L47 16 C48.5 15 51.5 15 53 16 Z"
					fill="#CDDC39"
					key={id}
					stroke="#1E293B"
					strokeWidth="1.5"
					transform={`rotate(${angle} 50 50)`}
				/>
			);
		})}
		<circle
			cx="50"
			cy="50"
			fill="#F0F4C3"
			r="6"
			stroke="#1E293B"
			strokeWidth="1.5"
		/>
	</svg>
);

// Mint Leaf SVG
const MintLeaf = ({ className }: { className?: string }) => (
	<svg
		className={`h-10 w-10 select-none transition-transform duration-300 hover:rotate-12 hover:scale-125 md:h-16 md:w-16 ${className}`}
		fill="none"
		viewBox="0 0 100 100"
		xmlns="http://www.w3.org/2000/svg"
	>
		<title>Mint Leaf decoration</title>
		{/* Base leaf shape */}
		<path
			d="M10 50 C20 15, 80 15, 90 50 C80 85, 20 85, 10 50 Z"
			fill="#4CAF50"
			stroke="#1E293B"
			strokeWidth="3"
		/>
		{/* Veins */}
		<path
			d="M10 50 Q50 50 90 50"
			stroke="#1E293B"
			strokeLinecap="round"
			strokeWidth="3"
		/>
		<path
			d="M30 50 Q45 35 60 25"
			stroke="#1E293B"
			strokeLinecap="round"
			strokeWidth="2"
		/>
		<path
			d="M50 50 Q65 38 80 32"
			stroke="#1E293B"
			strokeLinecap="round"
			strokeWidth="2"
		/>
		<path
			d="M30 50 Q45 65 60 75"
			stroke="#1E293B"
			strokeLinecap="round"
			strokeWidth="2"
		/>
		<path
			d="M50 50 Q65 62 80 68"
			stroke="#1E293B"
			strokeLinecap="round"
			strokeWidth="2"
		/>
	</svg>
);

// Ice Cube SVG
const IceCube = ({ className }: { className?: string }) => (
	<svg
		className={`h-12 w-12 select-none transition-transform duration-300 hover:scale-125 md:h-20 md:w-20 ${className}`}
		fill="none"
		viewBox="0 0 100 100"
		xmlns="http://www.w3.org/2000/svg"
	>
		<title>Ice Cube decoration</title>
		{/* Draw 3D-ish cube */}
		<path
			d="M50 20 L80 35 L80 65 L50 80 L20 65 L20 35 Z"
			fill="#E0F7FA"
			fillOpacity="0.7"
			stroke="#1E293B"
			strokeLinejoin="round"
			strokeWidth="3"
		/>
		{/* Inside facets */}
		<path
			d="M50 20 L50 80 M50 50 L80 35 M50 50 L20 35"
			stroke="#1E293B"
			strokeLinejoin="round"
			strokeWidth="2.5"
		/>
		{/* Highlights */}
		<path
			d="M25 40 L45 28"
			stroke="#FFFFFF"
			strokeLinecap="round"
			strokeWidth="2"
		/>
		<path
			d="M55 55 L75 45"
			stroke="#FFFFFF"
			strokeLinecap="round"
			strokeWidth="2"
		/>
	</svg>
);

export function FloatingElements() {
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	// Render nothing on server to prevent hydration issues
	if (!mounted) return null;

	return (
		<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
			{/* Top Left Lemon */}
			<div className="pointer-events-auto absolute top-[8%] left-[5%] animate-float-1">
				<LemonSlice />
			</div>

			{/* Top Right Mint */}
			<div className="pointer-events-auto absolute top-[12%] right-[8%] animate-float-2">
				<MintLeaf className="rotate-[45deg]" />
			</div>

			{/* Left Lime */}
			<div className="pointer-events-auto absolute top-[35%] left-[8%] animate-float-3">
				<LimeSlice />
			</div>

			{/* Right Ice Cube */}
			<div className="pointer-events-auto absolute top-[28%] right-[12%] animate-float-1">
				<IceCube className="rotate-[15deg]" />
			</div>

			{/* Bottom Left Ice Cube */}
			<div className="pointer-events-auto absolute top-[65%] left-[4%] animate-float-2">
				<IceCube className="rotate-[-10deg]" />
			</div>

			{/* Middle Right Lime */}
			<div className="pointer-events-auto absolute top-[55%] right-[5%] animate-float-3">
				<LimeSlice className="rotate-[60deg]" />
			</div>

			{/* Bottom Left Mint */}
			<div className="pointer-events-auto absolute bottom-[10%] left-[8%] animate-float-1">
				<MintLeaf className="rotate-[-30deg]" />
			</div>

			{/* Bottom Right Lemon */}
			<div className="pointer-events-auto absolute right-[10%] bottom-[8%] animate-float-2">
				<LemonSlice className="rotate-[120deg]" />
			</div>

			{/* Background subtle bubbles */}
			<div className="pointer-events-none absolute inset-0 select-none opacity-40">
				{BUBBLE_SPECS.map((bubble) => {
					return (
						<div
							className="absolute rounded-full border-2 border-lemon-400 bg-lemon-100/30"
							key={bubble.id}
							style={{
								left: `${bubble.left}%`,
								bottom: `-50px`,
								width: `${bubble.size}px`,
								height: `${bubble.size}px`,
								animation: `bubble-rise ${bubble.duration}s linear infinite`,
								animationDelay: `${bubble.delay}s`,
								WebkitAnimationDelay: `${bubble.delay}s`,
								// @ts-expect-error
								"--bubble-drift": `${bubble.drift}px`,
							}}
						/>
					);
				})}
			</div>
		</div>
	);
}
