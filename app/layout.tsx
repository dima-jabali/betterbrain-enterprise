import type React from "react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

import "./globals.css";

export const metadata = {
	title: "BetterBrain - Enterprise AI Solutions",
	description:
		"Custom AI solutions for enterprises combining RAG, agentic capabilities, and structured workflows",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`font-sans antialiased`}>
				<SiteHeader />

				<main className="min-h-screen">{children}</main>
			
				<SiteFooter />
			</body>
		</html>
	);
}
