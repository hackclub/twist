import "~/styles/globals.css";

import type { Metadata } from "next";
import { Fredoka, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { TRPCReactProvider } from "~/trpc/react";

export const metadata: Metadata = {
	title: "Twist - Hack Club",
	description:
		"Put a twist on a classic arcade game and earn a custom engraved metal arcade token!",
	icons: [{ rel: "icon", url: "/twist-ysws-logo.png" }],
};

const fredoka = Fredoka({
	subsets: ["latin"],
	variable: "--font-fredoka",
	weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html className={`${fredoka.variable} ${inter.variable}`} lang="en">
			<body className="bg-[#FFFDF0] font-fredoka text-charcoal antialiased">
				<TRPCReactProvider>{children}</TRPCReactProvider>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
