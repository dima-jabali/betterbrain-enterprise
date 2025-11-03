"use client";

import Link from "next/link";
import { Menu, Sparkles } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const solutions = [
	{
		title: "BetterInvoice",
		href: "/solutions/better-invoice",
		description: "Automated invoice processing and approval workflows",
	},
	{
		title: "BetterContracts",
		href: "/solutions/better-contracts",
		description: "Intelligent contract analysis and management",
	},
	{
		title: "BetterCompliance",
		href: "/solutions/better-compliance",
		description: "Regulatory compliance automation and monitoring",
	},
	{
		title: "BetterInsights",
		href: "/solutions/better-insights",
		description: "Enterprise search and analytics platform",
	},
	{
		title: "BetterSupport",
		href: "/solutions/better-support",
		description: "AI-powered customer support automation",
	},
	{
		title: "BetterHR",
		href: "/solutions/better-hr",
		description: "HR document and workflow management",
	},
];

const industries = [
	{
		title: "Financial Services",
		href: "/industries/financial-services",
		description: "Banking, insurance, and fintech solutions",
	},
	{
		title: "Consumer Goods",
		href: "/industries/consumer-goods",
		description: "Retail and CPG automation",
	},
	{
		title: "Manufacturing",
		href: "/industries/manufacturing",
		description: "Supply chain and operations optimization",
	},
	{
		title: "Healthcare",
		href: "/industries/healthcare",
		description: "Patient care and administrative workflows",
	},
];

export function SiteHeader() {
	const [mobileOpen, setMobileOpen] = useState(false);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 shadow-sm">
			<div className="container flex h-12 items-center justify-between px-6">
				<Link href="/" className="flex items-center gap-3 group">
						<Image src="/brain-dark.svg" alt="BetterBrain Logo" width={30} height={30} />
					
					<span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
						BetterBrain
					</span>
				</Link>

				{/* Desktop Navigation */}
				<NavigationMenu className="hidden lg:flex">
					<NavigationMenuList>
						<NavigationMenuItem>
							<NavigationMenuTrigger className="text-base">
								Solutions
							</NavigationMenuTrigger>
							<NavigationMenuContent>
								<ul className="grid w-[650px] gap-4 p-6 md:grid-cols-2">
									{solutions.map((solution) => (
										<li key={solution.href}>
											<NavigationMenuLink asChild>
												<Link
													href={solution.href}
													className="block select-none space-y-2 rounded-xl p-4 leading-none no-underline outline-none transition-all hover:bg-accent/10 hover:shadow-md focus:bg-accent/10 focus:shadow-md border border-transparent hover:border-accent/20"
												>
													<div className="text-base font-semibold leading-none text-foreground">
														{solution.title}
													</div>
													<p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
														{solution.description}
													</p>
												</Link>
											</NavigationMenuLink>
										</li>
									))}
								</ul>
							</NavigationMenuContent>
						</NavigationMenuItem>

						<NavigationMenuItem>
							<NavigationMenuTrigger className="text-base">
								Industries
							</NavigationMenuTrigger>
							<NavigationMenuContent>
								<ul className="grid w-[450px] gap-4 p-6">
									{industries.map((industry) => (
										<li key={industry.href}>
											<NavigationMenuLink asChild>
												<Link
													href={industry.href}
													className="block select-none space-y-2 rounded-xl p-4 leading-none no-underline outline-none transition-all hover:bg-accent/10 hover:shadow-md focus:bg-accent/10 focus:shadow-md border border-transparent hover:border-accent/20"
												>
													<div className="text-base font-semibold leading-none text-foreground">
														{industry.title}
													</div>
													<p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
														{industry.description}
													</p>
												</Link>
											</NavigationMenuLink>
										</li>
									))}
								</ul>
							</NavigationMenuContent>
						</NavigationMenuItem>

						<NavigationMenuItem>
							<Link href="/custom-solutions" legacyBehavior passHref>
								<NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-base font-medium">
									Custom Solutions
								</NavigationMenuLink>
							</Link>
						</NavigationMenuItem>

						<NavigationMenuItem>
							<Link href="/about" legacyBehavior passHref>
								<NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-base font-medium">
									About
								</NavigationMenuLink>
							</Link>
						</NavigationMenuItem>
					</NavigationMenuList>
				</NavigationMenu>

				<div className="flex items-center gap-3">
					<Button
						asChild
						variant="ghost"
						className="hidden lg:inline-flex text-base px-5"
					>
						<Link href="/contact">Contact Sales</Link>
					</Button>
					<Button
						asChild
						className="hidden lg:inline-flex text-base px-6 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-r from-primary to-secondary"
					>
						<Link href="/demo">Request Demo</Link>
					</Button>

					{/* Mobile Menu */}
					<Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
						<SheetTrigger asChild className="lg:hidden">
							<Button variant="ghost" size="icon">
								<Menu className="h-6 w-6" />
								<span className="sr-only">Toggle menu</span>
							</Button>
						</SheetTrigger>
						<SheetContent side="right" className="w-[300px] sm:w-[400px]">
							<nav className="flex flex-col gap-6 mt-8">
								<div className="flex flex-col gap-3">
									<h4 className="font-semibold text-lg">Solutions</h4>
									{solutions.map((solution) => (
										<Link
											key={solution.href}
											href={solution.href}
											className="text-base text-muted-foreground hover:text-foreground transition-colors pl-2"
											onClick={() => setMobileOpen(false)}
										>
											{solution.title}
										</Link>
									))}
								</div>
								<div className="flex flex-col gap-3">
									<h4 className="font-semibold text-lg">Industries</h4>
									{industries.map((industry) => (
										<Link
											key={industry.href}
											href={industry.href}
											className="text-base text-muted-foreground hover:text-foreground transition-colors pl-2"
											onClick={() => setMobileOpen(false)}
										>
											{industry.title}
										</Link>
									))}
								</div>
								<Link
									href="/custom-solutions"
									className="text-base font-medium pl-2"
									onClick={() => setMobileOpen(false)}
								>
									Custom Solutions
								</Link>
								<Link
									href="/about"
									className="text-base font-medium pl-2"
									onClick={() => setMobileOpen(false)}
								>
									About
								</Link>
								<div className="flex flex-col gap-3 pt-4">
									<Button asChild variant="outline" size="lg">
										<Link href="/contact" onClick={() => setMobileOpen(false)}>
											Contact Sales
										</Link>
									</Button>
									<Button
										asChild
										size="lg"
										className="bg-gradient-to-r from-primary to-secondary"
									>
										<Link href="/demo" onClick={() => setMobileOpen(false)}>
											Request Demo
										</Link>
									</Button>
								</div>
							</nav>
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</header>
	);
}
