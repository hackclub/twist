"use client";

import { useEffect, useRef, useState } from "react";

const MODES = [
	{
		id: "classic" as const,
		label: "classic",
		description: "steady paddle, steady ball",
		color: "#FFE566",
	},
	{
		id: "gravity" as const,
		label: "gravity",
		description: "the ball sinks between hits",
		color: "#84cc16",
	},
	{
		id: "split" as const,
		label: "split",
		description: "every rally adds another target",
		color: "#ef4444",
	},
	{
		id: "wind" as const,
		label: "wind",
		description: "sideways gusts bend the shot",
		color: "#34d399",
	},
] as const;

type ModeId = (typeof MODES)[number]["id"];

interface Ball {
	x: number;
	y: number;
	vx: number;
	vy: number;
}

const BASE_SPEED = 5;
const AI_SPEED = 3.8;
const PADDLE_PAD = 18;
const PADDLE_W = 12;
const BALL_R = 8;

function clamp(v: number, lo: number, hi: number) {
	return v < lo ? lo : v > hi ? hi : v;
}

function makeBall(W: number, H: number, dir = 1): Ball {
	const a = (Math.random() * 50 - 25) * (Math.PI / 180);
	return {
		x: W / 2,
		y: H * (0.3 + Math.random() * 0.4),
		vx: dir * BASE_SPEED * Math.cos(a),
		vy: BASE_SPEED * Math.sin(a),
	};
}

function pill(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	w: number,
	h: number,
) {
	const r = w / 2;
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
}

export function TwistGame() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const modeRef = useRef<ModeId>("classic");
	const keysRef = useRef(new Set<string>());
	const mouseYRef = useRef<number | null>(null);
	const rafRef = useRef(0);

	const [modeIndex, setModeIndex] = useState(0);
	const mode = MODES[modeIndex]!;

	useEffect(() => {
		modeRef.current = mode.id;
	}, [mode.id]);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d")!;
		if (!ctx) return;

		let W = 0;
		let H = 0;
		let playerY = 0;
		let aiY = 0;
		let balls: Ball[] = [];
		let playerScore = 0;
		let aiScore = 0;
		let wind = 0;
		let windTimer = 0;
		let lastMode: ModeId = "classic";

		const resize = () => {
			const dpr = window.devicePixelRatio || 1;
			const rect = canvas.getBoundingClientRect();
			W = rect.width * dpr;
			H = rect.height * dpr;
			canvas.width = W;
			canvas.height = H;
			const pH = H * 0.18;
			playerY = H / 2 - pH / 2;
			aiY = H / 2 - pH / 2;
			balls = [makeBall(W, H)];
			wind = 0;
			windTimer = 0;
		};

		resize();
		window.addEventListener("resize", resize);

		const onKeyDown = (e: KeyboardEvent) => {
			keysRef.current.add(e.key);
		};
		const onKeyUp = (e: KeyboardEvent) => {
			keysRef.current.delete(e.key);
		};
		window.addEventListener("keydown", onKeyDown);
		window.addEventListener("keyup", onKeyUp);

		const onMouseMove = (e: MouseEvent) => {
			const rect = canvas.getBoundingClientRect();
			mouseYRef.current =
				(e.clientY - rect.top) * (window.devicePixelRatio || 1);
		};
		const onMouseLeave = () => {
			mouseYRef.current = null;
		};
		canvas.addEventListener("mousemove", onMouseMove);
		canvas.addEventListener("mouseleave", onMouseLeave);

		const onTouchMove = (e: TouchEvent) => {
			e.preventDefault();
			const rect = canvas.getBoundingClientRect();
			const t = e.touches[0];
			if (t)
				mouseYRef.current =
					(t.clientY - rect.top) * (window.devicePixelRatio || 1);
		};
		canvas.addEventListener("touchmove", onTouchMove, { passive: false });

		function loop() {
			const currentMode = modeRef.current;
			const pH = H * 0.18;
			const pLeft = PADDLE_PAD;
			const pRight = W - PADDLE_PAD - PADDLE_W;

			// Reset on mode change
			if (currentMode !== lastMode) {
				balls = [makeBall(W, H)];
				wind = 0;
				windTimer = 0;
				lastMode = currentMode;
			}

			// Player paddle from mouse or keyboard
			if (mouseYRef.current !== null) {
				playerY = clamp(mouseYRef.current - pH / 2, 0, H - pH);
			} else {
				const spd = H * 0.012;
				const keys = keysRef.current;
				if (keys.has("w") || keys.has("W") || keys.has("ArrowUp"))
					playerY = clamp(playerY - spd, 0, H - pH);
				if (keys.has("s") || keys.has("S") || keys.has("ArrowDown"))
					playerY = clamp(playerY + spd, 0, H - pH);
			}

			// Wind update
			if (currentMode === "wind") {
				if (--windTimer <= 0) {
					wind = (Math.random() - 0.5) * 3;
					windTimer = 90 + Math.floor(Math.random() * 120);
				}
			} else {
				wind = 0;
			}

			// Ball physics & collision
			const toAdd: Ball[] = [];
			balls = balls.filter((b) => {
				if (currentMode === "gravity") b.vy += 0.25;

				if (currentMode === "wind") {
					b.vx += wind * 0.04;
					const spd = Math.hypot(b.vx, b.vy);
					if (spd > BASE_SPEED * 2.2) {
						b.vx = (b.vx / spd) * BASE_SPEED * 2.2;
						b.vy = (b.vy / spd) * BASE_SPEED * 2.2;
					}
				}

				b.x += b.vx;
				b.y += b.vy;

				// Wall bounce
				if (b.y - BALL_R < 0) {
					b.y = BALL_R;
					b.vy = Math.abs(b.vy);
				}
				if (b.y + BALL_R > H) {
					b.y = H - BALL_R;
					b.vy = -Math.abs(b.vy);
				}

				// Left paddle hit
				if (
					b.vx < 0 &&
					b.x - BALL_R < pLeft + PADDLE_W &&
					b.x + BALL_R > pLeft &&
					b.y + BALL_R > playerY &&
					b.y - BALL_R < playerY + pH
				) {
					const rel = (b.y - playerY) / pH - 0.5;
					const a = rel * (Math.PI / 3);
					const spd = Math.max(BASE_SPEED, Math.hypot(b.vx, b.vy) * 1.04);
					b.vx = Math.abs(spd * Math.cos(a));
					b.vy = spd * Math.sin(a);
					b.x = pLeft + PADDLE_W + BALL_R + 1;

					if (currentMode === "split" && balls.length + toAdd.length < 5) {
						const a2 = a + (Math.random() - 0.5) * 0.8;
						toAdd.push({
							x: b.x,
							y: b.y,
							vx: Math.abs(spd * Math.cos(a2)),
							vy: spd * Math.sin(a2),
						});
					}
				}

				// Right paddle hit
				if (
					b.vx > 0 &&
					b.x + BALL_R > pRight &&
					b.x - BALL_R < pRight + PADDLE_W &&
					b.y + BALL_R > aiY &&
					b.y - BALL_R < aiY + pH
				) {
					const rel = (b.y - aiY) / pH - 0.5;
					const a = rel * (Math.PI / 3);
					const spd = Math.max(BASE_SPEED, Math.hypot(b.vx, b.vy) * 1.04);
					b.vx = -Math.abs(spd * Math.cos(a));
					b.vy = spd * Math.sin(a);
					b.x = pRight - BALL_R - 1;

					if (currentMode === "split" && balls.length + toAdd.length < 5) {
						const a2 = a + (Math.random() - 0.5) * 0.8;
						toAdd.push({
							x: b.x,
							y: b.y,
							vx: -Math.abs(spd * Math.cos(a2)),
							vy: spd * Math.sin(a2),
						});
					}
				}

				// Out of bounds
				if (b.x + BALL_R < 0) {
					aiScore++;
					return false;
				}
				if (b.x - BALL_R > W) {
					playerScore++;
					return false;
				}
				return true;
			});

			balls.push(...toAdd);
			if (balls.length === 0) balls = [makeBall(W, H)];

			// AI tracks ball closest to its paddle
			const target = balls.reduce((best, b) =>
				Math.abs(b.x - pRight) < Math.abs(best.x - pRight) ? b : best,
			);
			const aiCenter = aiY + pH / 2;
			if (aiCenter < target.y - 4) aiY = clamp(aiY + AI_SPEED, 0, H - pH);
			else if (aiCenter > target.y + 4)
				aiY = clamp(aiY - AI_SPEED, 0, H - pH);

			// ── Draw ────────────────────────────────────────────────────────
			const ballColor = {
				classic: "#FFE566",
				gravity: "#84cc16",
				split: "#ef4444",
				wind: "#34d399",
			}[currentMode];

			ctx.fillStyle = "#101827";
			ctx.fillRect(0, 0, W, H);

			// Center dashed line
			ctx.save();
			ctx.setLineDash([H * 0.025, H * 0.025]);
			ctx.strokeStyle = "rgba(255,255,255,0.1)";
			ctx.lineWidth = Math.max(1, W * 0.003);
			ctx.beginPath();
			ctx.moveTo(W / 2, 0);
			ctx.lineTo(W / 2, H);
			ctx.stroke();
			ctx.restore();

			// Scores
			ctx.font = `bold ${Math.round(H * 0.1)}px "Fredoka One", monospace`;
			ctx.textAlign = "center";
			ctx.textBaseline = "top";
			ctx.fillStyle = "rgba(255,255,255,0.85)";
			ctx.fillText(String(playerScore), W * 0.35, H * 0.05);
			ctx.fillStyle = "rgba(255,255,255,0.28)";
			ctx.fillText(String(aiScore), W * 0.65, H * 0.05);

			// Controls hint
			ctx.font = `${Math.round(H * 0.038)}px "Fredoka One", sans-serif`;
			ctx.textAlign = "left";
			ctx.fillStyle = "rgba(255,255,255,0.2)";
			ctx.fillText("mouse / W·S", pLeft + PADDLE_W + 8, H * 0.88);

			// Wind arrow
			if (currentMode === "wind" && Math.abs(wind) > 0.15) {
				const cx = W / 2;
				const cy = H * 0.91;
				const len = clamp(Math.abs(wind) * 25, 15, 80);
				const d = Math.sign(wind);
				ctx.strokeStyle = "rgba(52,211,153,0.55)";
				ctx.lineWidth = 2;
				ctx.beginPath();
				ctx.moveTo(cx - d * len, cy);
				ctx.lineTo(cx + d * len, cy);
				ctx.stroke();
				ctx.fillStyle = "rgba(52,211,153,0.55)";
				ctx.beginPath();
				ctx.moveTo(cx + d * len, cy);
				ctx.lineTo(cx + d * len - d * 8, cy - 5);
				ctx.lineTo(cx + d * len - d * 8, cy + 5);
				ctx.closePath();
				ctx.fill();
				ctx.font = `${Math.round(H * 0.038)}px sans-serif`;
				ctx.textAlign = "center";
				ctx.fillStyle = "rgba(52,211,153,0.45)";
				ctx.fillText(`${wind > 0 ? "→" : "←"} wind`, cx, cy - H * 0.04);
			}

			// Paddles
			ctx.fillStyle = "#ffffff";
			pill(ctx, pLeft, playerY, PADDLE_W, pH);
			ctx.fill();

			ctx.fillStyle = "rgba(255,255,255,0.45)";
			pill(ctx, pRight, aiY, PADDLE_W, pH);
			ctx.fill();

			// Balls
			for (const b of balls) {
				ctx.shadowBlur = 18;
				ctx.shadowColor = ballColor;
				ctx.fillStyle = ballColor;
				ctx.beginPath();
				ctx.arc(b.x, b.y, BALL_R, 0, Math.PI * 2);
				ctx.fill();
				ctx.shadowBlur = 0;
			}

			rafRef.current = requestAnimationFrame(loop);
		}

		rafRef.current = requestAnimationFrame(loop);

		return () => {
			cancelAnimationFrame(rafRef.current);
			window.removeEventListener("resize", resize);
			window.removeEventListener("keydown", onKeyDown);
			window.removeEventListener("keyup", onKeyUp);
			canvas.removeEventListener("mousemove", onMouseMove);
			canvas.removeEventListener("mouseleave", onMouseLeave);
			canvas.removeEventListener("touchmove", onTouchMove);
		};
	}, []);

	return (
		<div className="cartoon-border cartoon-shadow-lg mx-auto w-full max-w-3xl rounded-2xl bg-charcoal p-3">
			<div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#101827]" style={{ border: "3px solid #fff176" }}>
				<canvas
					ref={canvasRef}
					className="absolute inset-0 h-full w-full"
					style={{ cursor: "none", touchAction: "none" }}
				/>
				{/* HTML overlays (don't interfere with canvas input) */}
				<div className="pointer-events-none absolute top-4 left-4">
					<span className="rounded-md bg-white/10 px-3 py-1 font-bold font-fredoka text-white text-sm">
						{mode.label}
					</span>
				</div>
				<div className="pointer-events-none absolute right-4 bottom-4 max-w-44 text-right font-semibold text-white/50 text-xs sm:text-sm">
					{mode.description}
				</div>
			</div>

			<div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
				{MODES.map((item, index) => (
					<button
						className={`citrus-hover cartoon-border rounded-full px-4 py-2 font-bold font-fredoka text-sm transition-transform active:scale-95 ${
							index === modeIndex
								? "text-charcoal"
								: "bg-white text-charcoal/70 hover:bg-lemon-100"
						}`}
						key={item.id}
						onClick={() => setModeIndex(index)}
						style={index === modeIndex ? { backgroundColor: item.color } : undefined}
						type="button"
					>
						{item.label}
					</button>
				))}
			</div>
		</div>
	);
}
