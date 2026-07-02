"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

type LemonBurst = {
	id: number;
	x: number;
	y: number;
	slices: {
		id: string;
		dx: number;
		dy: number;
		delay: number;
		rotate: number;
		size: number;
	}[];
};

const BURST_LIFETIME = 620;
const SLICE_COUNT = 3;

function isEditableTarget(target: EventTarget | null) {
	if (!(target instanceof HTMLElement)) {
		return false;
	}

	return Boolean(
		target.closest("input, textarea, select, [contenteditable='true']"),
	);
}

function LemonIcon({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			className={className}
			fill="none"
			viewBox="0 0 40 40"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M20 3C11 8 7 14 7 20s4 12 13 17c9-5 13-11 13-17S29 8 20 3Z"
				fill="#FFEB3B"
				stroke="#1E293B"
				strokeLinejoin="round"
				strokeWidth="2.4"
			/>
			<path
				d="M20 6c-5 4-8 8-8 14s3 10 8 14c5-4 8-8 8-14S25 10 20 6Z"
				fill="#FFF176"
			/>
			<path
				d="M20 7v26M13 15l14 10M27 15 13 25"
				stroke="#FBC02D"
				strokeLinecap="round"
				strokeWidth="1.6"
			/>
			<circle cx="20" cy="20" fill="#FFFDF0" r="3.2" />
		</svg>
	);
}

function createSlices() {
	return Array.from({ length: SLICE_COUNT }, (_, index) => {
		const angle = -72 + index * 54;
		const distance = 24 + index * 7;
		const radians = (angle * Math.PI) / 180;

		return {
			id: `slice-${index}`,
			delay: index * 34,
			dx: Math.cos(radians) * distance,
			dy: Math.sin(radians) * distance,
			rotate: -22 + index * 32,
			size: 15 + index * 2,
		};
	});
}

export function ClickLemons() {
	const [bursts, setBursts] = useState<LemonBurst[]>([]);

	useEffect(() => {
		let nextId = 0;

		const handlePointerDown = (event: PointerEvent) => {
			if (event.button !== 0 || isEditableTarget(event.target)) {
				return;
			}

			const burst = {
				id: nextId,
				slices: createSlices(),
				x: event.clientX,
				y: event.clientY,
			};

			nextId += 1;
			setBursts((current) => [...current.slice(-5), burst]);

			window.setTimeout(() => {
				setBursts((current) => current.filter((item) => item.id !== burst.id));
			}, BURST_LIFETIME);
		};

		window.addEventListener("pointerdown", handlePointerDown);

		return () => window.removeEventListener("pointerdown", handlePointerDown);
	}, []);

	return (
		<div
			aria-hidden="true"
			className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
		>
			{bursts.map((burst) => (
				<div
					className="absolute"
					key={burst.id}
					style={{ left: burst.x, top: burst.y }}
				>
					{burst.slices.map((slice) => (
						<span
							className="click-lemon absolute block"
							key={slice.id}
							style={
								{
									"--lemon-delay": `${slice.delay}ms`,
									"--lemon-x": `${slice.dx}px`,
									"--lemon-y": `${slice.dy}px`,
									"--lemon-rotate": `${slice.rotate}deg`,
									height: `${slice.size}px`,
									width: `${slice.size}px`,
								} as CSSProperties
							}
						>
							<LemonIcon className="h-full w-full drop-shadow-[1px_2px_0px_rgba(30,41,59,0.22)]" />
						</span>
					))}
				</div>
			))}
		</div>
	);
}
