"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ClickLemons } from "~/app/_components/ClickLemons";
import { FloatingElements } from "~/app/_components/FloatingElements";
import { TwistGame } from "~/app/_components/TwistGame";

const DrawnLemon = ({ size = 52 }: { size?: number }) => (
	<svg
		fill="none"
		height={Math.round(size * 0.78)}
		viewBox="0 0 64 50"
		width={size}
		xmlns="http://www.w3.org/2000/svg"
	>
		<ellipse cx="34" cy="43" fill="#1E293B" opacity={0.06} rx="18" ry="3.5" />
		<ellipse cx="32" cy="24" fill="#FFE566" rx="26" ry="19" stroke="#1E293B" strokeLinejoin="round" strokeWidth="2.5" />
		<path d="M6 24 C3 19 3 13 6 10 C9 14 9 20 6 24Z" fill="#FFE566" stroke="#1E293B" strokeLinejoin="round" strokeWidth="2.2" />
		<path d="M58 24 C61 19 61 13 58 10 C55 14 55 20 58 24Z" fill="#FFE566" stroke="#1E293B" strokeLinejoin="round" strokeWidth="2.2" />
		<path d="M26 5 C22 -2 13 -2 12 3 C16 5 22 7 26 5Z" fill="#66BB6A" stroke="#1E293B" strokeLinejoin="round" strokeWidth="1.8" />
		<path d="M27 5 L30 10" stroke="#1E293B" strokeLinecap="round" strokeWidth="2.2" />
		<path d="M17 16 C20 11 26 10 31 13" opacity={0.6} stroke="white" strokeLinecap="round" strokeWidth="2" />
	</svg>
);

const HERO_LEMONS = [
	{ id: "hl1", pos: { top: "3%", left: "2%" }, size: 46, rotate: 12, delay: 0.08, drift: 3.8 },
	{ id: "hl2", pos: { bottom: "5%", left: "3%" }, size: 54, rotate: -20, delay: 0.22, drift: 4.5 },
	{ id: "hl3", pos: { bottom: "4%", right: "4%" }, size: 46, rotate: 22, delay: 0.38, drift: 3.2 },
	{ id: "hl4", pos: { top: "4%", left: "45%" }, size: 32, rotate: -8, delay: 0.16, drift: 3.5, mdOnly: true },
	{ id: "hl5", pos: { top: "62%", left: "2%" }, size: 40, rotate: 34, delay: 0.3, drift: 4.2, mdOnly: true },
	{ id: "hl6", pos: { bottom: "14%", right: "7%" }, size: 36, rotate: -14, delay: 0.48, drift: 5.0, mdOnly: true },
];

function HeroDecoLemons() {
	return (
		<>
			{HERO_LEMONS.map(({ id, pos, size, rotate, delay, drift, mdOnly }) => (
				<div
					className={`pointer-events-none absolute select-none${mdOnly ? " hidden md:block" : ""}`}
					key={id}
					style={{ ...pos, rotate: `${rotate}deg` }}
				>
					<div
						style={{
							animation: `lemon-scatter-in 0.65s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}s both, lemon-drift ${drift}s ease-in-out ${delay + 0.65}s infinite`,
						}}
					>
						<DrawnLemon size={size} />
					</div>
				</div>
			))}
		</>
	);
}

function DraggableLemon() {
	const [pos, setPos] = useState({ x: 0, y: 0 });
	const [dragging, setDragging] = useState(false);
	const start = useRef<{ mx: number; my: number; px: number; py: number } | null>(null);

	const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
		e.currentTarget.setPointerCapture(e.pointerId);
		setDragging(true);
		start.current = { mx: e.clientX, my: e.clientY, px: pos.x, py: pos.y };
	};

	const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
		if (!start.current) return;
		// Compensate for the -22deg parent rotation so dragging tracks the pointer naturally
		const a = 22 * (Math.PI / 180);
		const dx = e.clientX - start.current.mx;
		const dy = e.clientY - start.current.my;
		setPos({
			x: start.current.px + dx * Math.cos(a) + dy * Math.sin(a),
			y: start.current.py - dx * Math.sin(a) + dy * Math.cos(a),
		});
	};

	const onPointerUp = () => {
		setDragging(false);
		start.current = null;
	};

	return (
		<div
			className="group relative shrink-0 select-none"
			style={{
				width: "clamp(4.6rem, 12vw, 10rem)",
				height: "clamp(4.6rem, 12vw, 10rem)",
				marginBottom: "clamp(0.3rem, 1vw, 0.8rem)",
				transform: `translate(${pos.x}px, ${pos.y}px)`,
				cursor: dragging ? "grabbing" : "grab",
				zIndex: dragging ? 9999 : 1,
				touchAction: "none",
				filter: dragging ? "drop-shadow(4px 6px 0px #1E293B)" : undefined,
				transition: dragging ? "none" : "filter 0.2s ease",
			}}
			onPointerCancel={onPointerUp}
			onPointerDown={onPointerDown}
			onPointerMove={onPointerMove}
			onPointerUp={onPointerUp}
		>
			{/* Entry animation wrapper — kept separate so spin doesn't conflict */}
			<div className="animate-lemon-twist-in relative h-full w-full">
				{/* Spin wrapper — only active on hover when not dragging */}
				<div className={`relative h-full w-full ${!dragging ? "group-hover:[animation:spin_0.45s_ease-out]" : ""}`}>
					<Image
						alt="Twist logo"
						className="object-contain drop-shadow-[4px_5px_0px_rgba(230,92,0,0.7)]"
						fill
						priority
						sizes="10rem"
						src="/twist-ysws-logo.png"
					/>
				</div>
			</div>
		</div>
	);
}

const prizes = [
	{
		hours: "1 hour",
		amount: "$5",
		title: "$5 Steam Gift Card",
		description: "Ship a twisted arcade game in just 1 hour and pick any game on Steam up to $5. Fully on us and for free!",
	},
	{
		hours: "3 hours",
		amount: "$15",
		title: "$15 Steam Gift Card",
		description: "Ship a twisted arcade game and pick any game on Steam up to $15. Fully on us and for free!",
	},
	{
		hours: "10 hours",
		amount: "$50",
		title: "$50 Steam Gift Card",
		description: "Go all-in for 10 hours and pick any game on Steam up to $50. Fully on us and for free!",
	},
];

function PrizeCard() {
	const [activeIndex, setActiveIndex] = useState(1);
	const prize = prizes[activeIndex]!;

	return (
		<section className="container relative z-10 mx-auto px-4 py-20 md:py-28" id="prize">
			<div className="mx-auto max-w-3xl">
				{/* Horizontal card selector */}
				<div className="mb-3 grid grid-cols-3 gap-3">
					{prizes.map((p, i) => {
						const isActive = i === activeIndex;
						return (
							<button
								key={p.hours}
								type="button"
								onClick={() => setActiveIndex(i)}
								className={`rounded-2xl border px-4 py-5 text-left transition-all duration-200 ease-out ${isActive
									? "border-charcoal/10 bg-lemon-200 shadow-[0_2px_16px_rgba(30,41,59,0.09)]"
									: "border-charcoal/[0.06] bg-lemon-50/60 hover:border-charcoal/[0.09] hover:bg-lemon-100/60"
									}`}
							>
								<div className="mb-2.5 text-[10px] font-semibold uppercase tracking-widest text-charcoal/40">
									{p.hours}
								</div>
								<div
									className={`font-fredoka font-bold leading-none transition-all duration-200 ${isActive ? "text-4xl text-charcoal" : "text-3xl text-charcoal/50"
										}`}
								>
									{p.amount}
								</div>
								<div
									className={`mt-1.5 text-xs font-medium transition-colors duration-200 ${isActive ? "text-charcoal/55" : "text-charcoal/30"
										}`}
								>
									Steam card
								</div>
							</button>
						);
					})}
				</div>

				{/* Detail card */}
				<div
					className="overflow-hidden rounded-3xl border border-charcoal/[0.08] bg-lemon-100"
					style={{ boxShadow: "0 4px 32px rgba(30,41,59,0.06)" }}
				>
					<div className="flex items-center justify-between px-8 pt-8 pb-0">
						<span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/35">
							Prize
						</span>
						<span className="rounded-full border border-charcoal/10 bg-white/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-charcoal/45">
							{prize.hours}
						</span>
					</div>
					<div className="flex flex-col items-center gap-8 p-8 md:flex-row">
						<div className="min-w-0 flex-1">
							<h2 className="mb-3 font-fredoka text-4xl font-bold leading-none text-charcoal md:text-5xl">
								{prize.title}
							</h2>
							<p className="mb-7 max-w-xs text-sm leading-relaxed text-charcoal/50">
								{prize.description}
							</p>
							<ul className="flex flex-col gap-2.5 text-sm text-charcoal/60">
								{[
									"Any game on Steam, your choice",
									"Instant digital delivery, worldwide",
									"Funded by Hack Club — no strings attached",
								].map((perk) => (
									<li className="flex items-center gap-2.5" key={perk}>
										<span className="shrink-0 text-lime-600">✓</span>
										{perk}
									</li>
								))}
							</ul>
						</div>
						<div className="shrink-0">
							<Image
								alt={`${prize.amount} Steam Gift Card`}
								className="h-auto w-44 drop-shadow-xl md:w-52"
								height={220}
								src="/steam-cards-stack.png"
								width={220}
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<div className="border border-charcoal/[0.08] rounded-2xl bg-lemon-100 overflow-hidden transition-all duration-200">
			<button
				className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-charcoal/70 hover:text-charcoal transition-colors hover:bg-lemon-50"
				onClick={() => setIsOpen(!isOpen)}
				type="button"
			>
				<span className="text-sm md:text-base">{question}</span>
				<span
					className={`shrink-0 text-charcoal/25 transition-transform duration-300 text-xl leading-none ${isOpen ? "rotate-45 text-hcred" : ""}`}
				>
					+
				</span>
			</button>
			<div
				className={`border-t border-charcoal/[0.06] px-5 text-charcoal/55 text-sm leading-relaxed transition-all duration-300 ease-in-out ${isOpen ? "max-h-60 py-4 opacity-100" : "pointer-events-none max-h-0 py-0 opacity-0"
					}`}
				style={{ overflow: "hidden" }}
			>
				{answer}
			</div>
		</div>
	);
}

// $50 first, then $15, then $5; durations = ms each shows before sliding away
const TICKER_TIERS = ["$50", "$15", "$5"] as const;
const TICKER_DURATIONS = [3800, 2400, 2400];

function PriceTicker() {
	const tiers = TICKER_TIERS;
	const items = [...tiers, tiers[0]!];
	const n = items.length;
	const [idx, setIdx] = useState(0);
	const [animated, setAnimated] = useState(true);
	const [measuredWidths, setMeasuredWidths] = useState<number[]>([]);
	const sizerRefs = useRef<(HTMLSpanElement | null)[]>([null, null, null]);
	const lockRef = useRef(false);

	useEffect(() => {
		const measure = () => {
			const w = sizerRefs.current.map(el => el?.offsetWidth ?? 0);
			if (w.some(x => x > 0)) setMeasuredWidths(w);
		};
		measure();
		window.addEventListener("resize", measure);
		return () => window.removeEventListener("resize", measure);
	}, []);

	useEffect(() => {
		let slideTimer: ReturnType<typeof setTimeout>;
		let resetTimer: ReturnType<typeof setTimeout>;

		const schedule = (currentIdx: number) => {
			slideTimer = setTimeout(() => {
				if (lockRef.current) return;
				const next = currentIdx + 1;
				if (next === tiers.length) {
					lockRef.current = true;
					setIdx(next);
					resetTimer = setTimeout(() => {
						setAnimated(false);
						setIdx(0);
						requestAnimationFrame(() =>
							requestAnimationFrame(() => {
								setAnimated(true);
								lockRef.current = false;
								schedule(0);
							})
						);
					}, 520);
				} else {
					setIdx(next);
					schedule(next);
				}
			}, TICKER_DURATIONS[currentIdx % tiers.length]!);
		};

		schedule(0);
		return () => {
			clearTimeout(slideTimer);
			clearTimeout(resetTimer);
		};
	}, []);

	const easing = "0.5s cubic-bezier(0.22, 1, 0.36, 1)";
	const visibleIdx = idx % tiers.length;
	const cardW = measuredWidths[visibleIdx] ? `${measuredWidths[visibleIdx]}px` : undefined;

	return (
		<>
			{/* Invisible sizers — sit in the h1's font context to get real rendered widths */}
			<span
				aria-hidden="true"
				style={{
					position: "absolute",
					visibility: "hidden",
					pointerEvents: "none",
					fontWeight: 900,
					whiteSpace: "nowrap",
				}}
			>
				{tiers.map((price, i) => (
					<span key={price} ref={el => { sizerRefs.current[i] = el; }}>
						{price}
					</span>
				))}
			</span>

			<span
				style={{
					display: "inline-block",
					overflow: "hidden",
					boxSizing: "content-box",
					height: "1.0em",
					width: cardW,
					verticalAlign: "middle",
					background: "#FFE566",
					border: "2px solid #1E293B",
					borderRadius: "0.15em",
					padding: "0 0.18em",
					boxShadow: "2px 2px 0 #1E293B, 5px 5px 0 rgba(255,230,50,0.55), 7px 7px 0 rgba(30,41,59,0.2)",
					transform: "rotate(-4deg)",
					marginRight: "0.12em",
					transition: animated ? `width ${easing}` : "none",
				}}
			>
				<span
					style={{
						display: "flex",
						flexDirection: "column",
						height: `${n * 1.0}em`,
						transform: `translateY(-${(idx / n) * 100}%)`,
						transition: animated ? `transform ${easing}` : "none",
					}}
				>
					{items.map((price, i) => (
						<span
							key={i}
							style={{
								height: "1.0em",
								display: "flex",
								alignItems: "center",
								flexShrink: 0,
								color: "#1E293B",
								fontWeight: 900,
								whiteSpace: "nowrap",
							}}
						>
							{price}
						</span>
					))}
				</span>
			</span>
		</>
	);
}

function DeadlineBanner() {
	// July 6, 2026 11:59 PM EDT (UTC-4)
	const deadline = new Date("2026-07-07T03:59:00Z");
	const [localStr, setLocalStr] = useState<string | null>(null);

	useEffect(() => {
		const fmt = new Intl.DateTimeFormat([], {
			hour: "numeric",
			minute: "2-digit",
			timeZoneName: "short",
		});
		const parts = fmt.formatToParts(deadline);
		const time = parts.filter(p => p.type !== "timeZoneName").map(p => p.value).join("").trim();
		const tz = parts.find(p => p.type === "timeZoneName")?.value ?? "";
		// Only show local if it differs from Eastern time
		const userTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
		if (!userTZ.includes("New_York") && !userTZ.includes("Eastern")) {
			setLocalStr(`${time} ${tz}`);
		}
	}, []);

	return (
		<div className="mt-10 flex justify-center">
			<div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl border border-charcoal/10 bg-white/70 px-5 py-3 text-center shadow-sm">
				<span className="text-base">⏰</span>
				<span className="font-semibold text-charcoal text-sm">
					Submissions close <span className="text-charcoal font-bold">Monday, July 6th</span> at{" "}
					<span className="font-bold">11:59 PM EST</span>
				</span>
				{localStr && (
					<>
						<span className="text-charcoal/25 text-sm hidden sm:inline">·</span>
						<span className="text-charcoal/50 text-sm">
							that&apos;s <span className="font-semibold text-charcoal/70">{localStr}</span> your time
						</span>
					</>
				)}
			</div>
		</div>
	);
}

export default function Home() {
	return (
		<div className="relative min-h-screen bg-[#FFFDF0] text-charcoal overflow-x-hidden font-fredoka selection:bg-lemon-500 selection:text-charcoal">
			<ClickLemons />
			<FloatingElements />

			{/* HERO */}
			<section className="relative z-10 p-3 md:p-5 lg:p-7">
				<div
					className="border border-charcoal/[0.08] rounded-3xl relative flex flex-col md:flex-row items-center gap-8 md:gap-4 p-6 md:p-10 lg:p-14"
					style={{
						minHeight: "85vh",
						boxShadow: "0 2px 48px rgba(30,41,59,0.05)",
					}}
				>
					{/* Background + decorative layer — overflow-hidden here clips only cosmetic content */}
					<div className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden">
						<div className="absolute inset-0 bg-lemon-100" />
						<div
							className="absolute inset-0"
							style={{
								background:
									"radial-gradient(ellipse 55% 60% at 28% 55%, rgba(255,235,59,0.10) 0%, transparent 65%)",
							}}
						/>
						<HeroDecoLemons />
					</div>

					{/* Hack Club badge */}
					<div className="absolute top-5 right-5 z-10">
						<a href="https://hackclub.com" rel="noopener noreferrer" target="_blank">
							<Image
								alt="Hack Club Flag"
								className="h-auto opacity-70 hover:opacity-100 transition-opacity"
								height={184}
								src="/hack-club-flag.png"
								width={90}
							/>
						</a>
					</div>

					{/* Left: Logo */}
					<div className="relative flex-1 flex items-center justify-center py-10 md:py-0">
						<div
							className="animate-summer-pop flex flex-col"
							style={{ transform: "rotate(-22deg) translateY(-6%)" }}
						>
							<p
								className="font-black font-fredoka uppercase mb-2"
								style={{
									fontSize: "clamp(0.65rem, 1.6vw, 1rem)",
									color: "#1E293B",
									textShadow: "2px 2px 0px #FFEB3B",
									letterSpacing: "0.05em",
								}}
							>
								Made with 💛 by Barnav @ Hack Club
							</p>
							<div className="flex flex-nowrap items-end gap-x-1">
								<span
									className="font-fredoka font-black uppercase leading-none"
									style={{
										fontSize: "clamp(5.5rem, 14vw, 11rem)",
										color: "#FFE566",
										WebkitTextStroke: "4px #1E293B",
										textShadow: "5px 5px 0px #E65C00, 9px 9px 0px #1E293B",
									}}
								>
									twi
								</span>
								<DraggableLemon />
								<span
									className="font-fredoka font-black uppercase leading-none"
									style={{
										fontSize: "clamp(5.5rem, 14vw, 11rem)",
										color: "#FFE566",
										WebkitTextStroke: "4px #1E293B",
										textShadow: "5px 5px 0px #E65C00, 9px 9px 0px #1E293B",
									}}
								>
									t
								</span>
							</div>
						</div>
					</div>

					{/* Right: Headline + CTA */}
					<div className="relative flex-1 flex flex-col items-start gap-5 md:gap-6 md:pl-8">
						<h1
							className="animate-summer-rise font-black font-fredoka text-charcoal leading-[1.05]"
							style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", animationDelay: "0.15s" }}
						>
							Ship a twisted arcade game.{" "}
							<span>
								Earn a <PriceTicker /> Steam Gift Card.
							</span>
						</h1>
						<p className="animate-summer-rise text-charcoal/55 text-sm md:text-base leading-relaxed max-w-xs" style={{ animationDelay: "0.28s" }}>
							Take a classic arcade game, inject one weird rule change, and host it on the web.
							Earn a $5 gift card for 1 hour, $15 for 3 hours, or even $50 for a full 10-hour build! That's right, all for building cool <i>twisted</i> Arcade Game!
						</p>
						<div className="animate-summer-rise flex flex-wrap items-center gap-3" style={{ animationDelay: "0.4s" }}>
							<a
								className="citrus-hover rounded-full bg-lemon-500 border border-charcoal/20 px-6 py-3 font-bold font-fredoka text-charcoal text-sm md:text-base transition-all hover:bg-lemon-400 active:scale-95"
								href="#submit"
								style={{ boxShadow: "3px 3px 0px rgba(30,41,59,0.12)" }}
							>
								Submit your build
							</a>
							<a
								className="text-charcoal/40 text-sm font-semibold hover:text-charcoal/70 transition-colors"
								href="#prize"
							>
								See the prize →
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* DIVIDER STRIP */}
			<div className="relative z-10 w-full px-3 md:px-5 lg:px-7 -mt-3">
				<div className="flex items-center justify-center gap-6 md:gap-10 rounded-b-3xl border border-t-0 border-charcoal/[0.08] bg-lemon-200/60 px-6 py-3.5">
					<div className="flex items-center gap-2 text-charcoal/50 text-xs font-semibold uppercase tracking-widest">
						<span>Questions? Join{" "}
							<a
								href="https://slack.hackclub.com"
								rel="noopener noreferrer"
								target="_blank"
								className="text-charcoal/70 underline underline-offset-2 hover:text-charcoal transition-colors"
							>
								Slack
							</a>
							{" "}and find us in{" "}
							<span className="inline-block rounded px-1.5 py-0.5 bg-violet-100 text-violet-600 font-bold normal-case tracking-normal">#twist</span>
						</span>
					</div>
				</div>
			</div>

			{/* HOW IT WORKS */}
			<section className="container relative z-10 mx-auto px-4 py-20 md:py-28" id="concept">
				<div className="mx-auto max-w-4xl">
					<div className="text-center mb-12">
						<p className="text-charcoal/30 text-[11px] font-semibold uppercase tracking-[0.2em] mb-3">
							How it Works
						</p>
						<h2 className="font-bold font-fredoka text-charcoal text-3xl md:text-4xl">
							Three steps to ship
						</h2>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
						{[
							{
								num: "01",
								title: "Pick a Classic",
								body: "Start with a traditional retro game — Pong, Tetris, Asteroids, Pac-Man. Keep the core mechanics recognizable.",
								accent: "bg-lemon-100 border-lemon-200",
							},
							{
								num: "02",
								title: "Inject a Twist",
								body: "Code in one weird rule change. Shrinking paddles, split balls, gravity flips, wind physics. Make it surprising.",
								accent: "bg-lime-100 border-lime-200",
							},
							{
								num: "03",
								title: "Claim Your Steam Card",
								body: "Host on GitHub Pages and fill out the submit form. Once validated, we send you a Steam gift card — $5 for 1 hr, $15 for 3 hrs, or $50 for 10 hrs.",
								accent: "bg-mint-50 border-mint-100",
							},
						].map((step) => (
							<div
								className={`border rounded-2xl ${step.accent} p-6 transition-all hover:-translate-y-0.5`}
								key={step.num}
								style={{ boxShadow: "0 2px 0px rgba(30,41,59,0.06)" }}
							>
								<p className="font-black font-fredoka text-charcoal/[0.1] text-5xl mb-4 leading-none">
									{step.num}
								</p>
								<h3 className="font-bold font-fredoka text-charcoal text-lg mb-2">
									{step.title}
								</h3>
								<p className="text-charcoal/50 text-sm leading-relaxed">{step.body}</p>
							</div>
						))}
					</div>
					<DeadlineBanner />
				</div>
			</section>

			{/* GAME DEMO */}
			<section
				className="relative z-10 w-full border-charcoal/[0.07] border-y bg-lemon-50/40 py-20"
				id="simulator"
			>
				<div className="container mx-auto px-4">
					<div className="mx-auto max-w-4xl">
						<div className="text-center mb-10">
							<h2 className="font-bold font-fredoka text-charcoal text-3xl md:text-4xl">
								Test Drive a Twist
							</h2>
						</div>
						<TwistGame />
						<p className="mt-5 text-center text-charcoal/45 text-sm">
							Any one of these twists counts as a submission. Pick one like this and build it, or make your own!
						</p>
					</div>
				</div>
			</section>

			{/* PRIZE */}
			<PrizeCard />

			{/* FAQ */}
			<section className="container relative z-10 mx-auto px-4 pb-24" id="faq">
				<div className="mx-auto max-w-2xl">
					<div className="text-center mb-10">
						<p className="text-charcoal/30 text-[11px] font-semibold uppercase tracking-[0.2em] mb-3">
							FAQ
						</p>
						<h2 className="font-bold font-fredoka text-charcoal text-3xl md:text-4xl">
							Got questions?
						</h2>
					</div>
					<div className="flex flex-col gap-2">
						<FAQItem
							answer="All high school students, middle schoolers, or teenagers younger than 18 are eligible. We ship to teenagers anywhere in the world."
							question="Who can participate?"
						/>
						<FAQItem
							answer="Any mechanical, control-based, or visual change that deviates from standard game behavior — and must be coded by you. Examples: Pong where the paddles shrink every hit, Tetris with floating wind force, Pac-Man where the map rotates."
							question="What counts as an acceptable 'twist'?"
						/>
						<FAQItem
							answer="Any open-source language or engine that runs in a browser frame (GitHub Pages)! Popular choices include HTML5 Canvas, Kaboom.js, p5.js, Phaser, Scratch, Python via Pyodide, or Unity/Godot web builds."
							question="What technologies can I use?"
						/>
						<FAQItem
							answer="Push your game to a public GitHub repository and host it on GitHub Pages. Fill out the submit form and our community arcade validators will play it. If it works and has a cool twist, your token is ordered immediately!"
							question="How do I claim my token?"
						/>
						<FAQItem
							answer="Yes! Hack Club is a registered 501(c)(3) nonprofit. All programs, servers, events, and Steam gift cards are completely funded by donations — free for teenagers globally."
							question="Is this really free?"
						/>
					</div>
				</div>
			</section>

			{/* SUBMIT CTA */}
			<section id="submit" className="container relative z-10 mx-auto px-4 pb-20">
				<div
					className="border border-lemon-300 rounded-3xl mx-auto max-w-lg p-8 md:p-12 text-center bg-lemon-400"
					style={{ boxShadow: "4px 4px 0px rgba(30,41,59,0.10)" }}
				>
					<h3 className="font-bold font-fredoka text-charcoal text-2xl md:text-3xl mb-2">
						Ready to Twist?
					</h3>
					<p className="text-charcoal/60 text-sm mb-8">
						Ship your twisted arcade game and claim your Steam gift card — up to $50.
					</p>
					<a
						className="inline-block rounded-full border border-charcoal bg-charcoal px-8 py-3 font-bold font-fredoka text-base text-white hover:bg-charcoal/80 transition-all active:scale-95"
						href="https://forms.hackclub.com/t/czQyRgcKocus"
						rel="noopener noreferrer"
						target="_blank"
					>
						Submit Your Build
					</a>
				</div>
			</section>

			{/* FOOTER */}
			<footer className="container relative z-10 mx-auto px-4 py-8 text-center border-t border-charcoal/[0.07] text-charcoal/30 text-xs font-semibold">
				<p>© {new Date().getFullYear()} Twist Program, a Hack Club program.</p>
				<p className="mt-1">
					Built with love in VT, USA · Open-source on{" "}
					<a
						className="underline hover:text-charcoal/60 transition-colors"
						href="https://github.com/hackclub/twist"
						rel="noopener noreferrer"
						target="_blank"
					>
						GitHub
					</a>
				</p>
			</footer>
		</div>
	);
}
