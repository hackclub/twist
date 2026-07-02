"use client";

import Image from "next/image";
import type React from "react";
import { useState } from "react";
import { ClickLemons } from "~/app/_components/ClickLemons";
import { FloatingElements } from "~/app/_components/FloatingElements";
import { TwistGame } from "~/app/_components/TwistGame";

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

export default function Home() {
	const [shippedEmail, setShippedEmail] = useState("");
	const [submittedForm, setSubmittedForm] = useState(false);

	const handleFormSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (shippedEmail) setSubmittedForm(true);
	};

	return (
		<div className="relative min-h-screen bg-[#FFFDF0] text-charcoal overflow-x-hidden font-fredoka selection:bg-lemon-500 selection:text-charcoal">
			<ClickLemons />
			<FloatingElements />

			{/* HERO */}
			<section className="relative z-10 p-3 md:p-5 lg:p-7">
				<div
					className="border border-charcoal/[0.08] rounded-3xl bg-lemon-100 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 md:gap-4 p-6 md:p-10 lg:p-14"
					style={{
						minHeight: "72vh",
						boxShadow: "0 2px 48px rgba(30,41,59,0.05)",
					}}
				>
					{/* Citrus radial wash */}
					<div
						className="pointer-events-none absolute inset-0"
						style={{
							background:
								"radial-gradient(ellipse 55% 60% at 28% 55%, rgba(255,235,59,0.10) 0%, transparent 65%)",
						}}
					/>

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
							style={{ transform: "rotate(-22deg)" }}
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
								Sponsored by Barnav &amp; Hack Club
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
								<div
									className="relative shrink-0"
									style={{
										width: "clamp(4.6rem, 12vw, 10rem)",
										height: "clamp(4.6rem, 12vw, 10rem)",
										marginBottom: "clamp(0.3rem, 1vw, 0.8rem)",
									}}
								>
									<Image
										alt="Twist logo"
										className="object-contain drop-shadow-[4px_5px_0px_rgba(230,92,0,0.7)]"
										fill
										priority
										sizes="8rem"
										src="/twist-ysws-logo.png"
									/>
								</div>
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
							<span
								style={{
									color: "#FFEB3B",
									WebkitTextStroke: "2px #1E293B",
									textShadow: "3px 3px 0px #1E293B",
								}}
							>
								Earn a custom metal token.
							</span>
						</h1>
						<p className="animate-summer-rise text-charcoal/55 text-sm md:text-base leading-relaxed max-w-xs" style={{ animationDelay: "0.28s" }}>
							Take a classic arcade game, inject one weird rule change, host it
							on the web and we'll mail you a custom precision-engraved metal coin with your name and remixed game logo!
						</p>
						<div className="animate-summer-rise flex flex-wrap items-center gap-3" style={{ animationDelay: "0.4s" }}>
							<a
								className="citrus-hover rounded-full bg-lemon-500 border border-charcoal/20 px-6 py-3 font-bold font-fredoka text-charcoal text-sm md:text-base transition-all hover:bg-lemon-400 active:scale-95"
								href="#simulator"
								style={{ boxShadow: "3px 3px 0px rgba(30,41,59,0.12)" }}
							>
								Submit your build
							</a>
							<a
								className="text-charcoal/40 text-sm font-semibold hover:text-charcoal/70 transition-colors"
								href="#prize"
							>
								See the token →
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* DIVIDER STRIP */}
			<div className="relative z-10 w-full px-3 md:px-5 lg:px-7 -mt-3">
				<div className="flex items-center justify-center gap-6 md:gap-10 rounded-b-3xl border border-t-0 border-charcoal/[0.08] bg-lemon-200/60 px-6 py-3.5">
					<div className="flex items-center gap-2 text-charcoal/50 text-xs font-semibold uppercase tracking-widest">
						<span>take a game, twist it, and get a metal-cut arcade token to boot!</span>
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
								title: "Get Metal Token",
								body: "Host your build on GitHub Pages. Once validated, we mail you a custom engraved coin worldwide, for free.",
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
							<p className="text-charcoal/30 text-[11px] font-semibold uppercase tracking-[0.2em] mb-3">
								Twist Simulator
							</p>
							<h2 className="font-bold font-fredoka text-charcoal text-3xl md:text-4xl">
								Test Drive a Twist
							</h2>
						</div>
						<TwistGame />
					</div>
				</div>
			</section>

			{/* PRIZE */}
			<section className="container relative z-10 mx-auto px-4 py-20 md:py-28" id="prize">
				<div
					className="border border-charcoal/[0.08] rounded-3xl bg-lemon-100 mx-auto max-w-5xl p-8 md:p-14 flex flex-col md:flex-row items-center gap-10 md:gap-16"
					style={{ boxShadow: "0 2px 40px rgba(30,41,59,0.04)" }}
				>
					<div className="flex-1">
						<div className="inline-block rounded-md border border-lemon-300 bg-lemon-100 px-3 py-1 font-bold font-fredoka text-lemon-700 text-xs uppercase mb-5">
							The Bounty 🏆
						</div>
						<h2 className="font-bold font-fredoka text-charcoal text-3xl md:text-4xl leading-tight mb-5">
							Custom Metal
							<br />
							Arcade Token
						</h2>
						<p className="text-charcoal/50 text-sm leading-relaxed mb-7 max-w-sm">
							Not cheap plastic. Heavy, precision metal coins custom-manufactured
							for every teenager who ships a twisted arcade game.
						</p>
						<ul className="flex flex-col gap-3 text-charcoal/65 text-sm">
							{[
								"Heavy-weight metallic coin — brass & nickel finish",
								"Precision laser-engraved with your game name and pixel-art logo",
								"Housed in a Retro Twist velvet collectible coin pocket",
								"Delivered worldwide for free, fully sponsored by Hack Club",
							].map((item) => (
								<li className="flex items-start gap-2.5" key={item}>
									<span className="text-lime-700 mt-0.5 shrink-0">✓</span>
									{item}
								</li>
							))}
						</ul>
					</div>
					<div className="relative h-56 w-56 md:h-72 md:w-72 shrink-0 flex items-center justify-center">
						<Image
							alt="Custom Metal Arcade Token"
							className="object-contain hover:scale-105 hover:rotate-3 transition-all duration-500"
							fill
							sizes="(max-width: 768px) 224px, 288px"
							src="/arcade_token.png"
							style={{
								filter: "drop-shadow(4px 8px 0px rgba(30,41,59,0.18))",
							}}
						/>
					</div>
				</div>
			</section>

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
							answer="Yes! Hack Club is a registered 501(c)(3) nonprofit. All programs, servers, events, shipping, and tokens are completely funded by donations — free for teenagers globally."
							question="Is this really free?"
						/>
					</div>
				</div>
			</section>

			{/* SUBMIT FORM */}
			<section className="container relative z-10 mx-auto px-4 pb-20">
				<div
					className="border border-lemon-300 rounded-3xl mx-auto max-w-lg p-8 md:p-12 text-center bg-lemon-400"
					style={{ boxShadow: "4px 4px 0px rgba(30,41,59,0.10)" }}
				>
					<h3 className="font-bold font-fredoka text-charcoal text-2xl md:text-3xl mb-2">
						Ready to Twist?
					</h3>
					<p className="text-charcoal/60 text-sm mb-8">
						Get alerts when signups open and receive game starter templates in your inbox.
					</p>
					{submittedForm ? (
						<div className="rounded-xl border border-charcoal/20 bg-white/70 p-4 font-bold font-fredoka text-charcoal">
							🎉 You're on the list! Get ready to code.
						</div>
					) : (
						<form
							className="flex flex-col sm:flex-row gap-2 justify-center"
							onSubmit={handleFormSubmit}
						>
							<input
								className="w-full rounded-full border border-charcoal/20 bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/35 outline-none focus:border-charcoal/40 transition-colors sm:max-w-[240px]"
								onChange={(e) => setShippedEmail(e.target.value)}
								placeholder="Enter your email"
								required
								type="email"
								value={shippedEmail}
							/>
							<button
								className="whitespace-nowrap rounded-full border border-charcoal bg-charcoal px-6 py-2.5 font-bold font-fredoka text-sm text-white hover:bg-charcoal/80 transition-all active:scale-95"
								type="submit"
							>
								Keep Me Updated
							</button>
						</form>
					)}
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
