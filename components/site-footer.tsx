import Link from "next/link";

export function SiteFooter() {
	return (
		<footer className="border-t border-border bg-muted/30">
			<div className="container py-12 md:py-16 px-8">
				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
					<div className="lg:col-span-2">
						<Link href="/" className="flex items-center gap-2">
							<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
								<span className="text-lg font-bold text-primary-foreground">
									B
								</span>
							</div>
							<span className="text-xl font-semibold">BetterBrain</span>
						</Link>
						<p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-md">
							Enterprise AI solutions that combine RAG, agentic capabilities,
							and structured workflows for high-quality, reliable automation.
						</p>
					</div>

					<div>
						<h3 className="font-semibold mb-4">Solutions</h3>
						<ul className="space-y-3 text-sm">
							<li>
								<Link
									href="/solutions/better-invoice"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									BetterInvoice
								</Link>
							</li>
							<li>
								<Link
									href="/solutions/better-contracts"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									BetterContracts
								</Link>
							</li>
							<li>
								<Link
									href="/solutions/better-compliance"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									BetterCompliance
								</Link>
							</li>
							<li>
								<Link
									href="/solutions/better-insights"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									BetterInsights
								</Link>
							</li>
							<li>
								<Link
									href="/solutions/better-support"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									BetterSupport
								</Link>
							</li>
							<li>
								<Link
									href="/solutions/better-hr"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									BetterHR
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h3 className="font-semibold mb-4">Industries</h3>
						<ul className="space-y-3 text-sm">
							<li>
								<Link
									href="/industries/financial-services"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									Financial Services
								</Link>
							</li>
							<li>
								<Link
									href="/industries/consumer-goods"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									Consumer Goods
								</Link>
							</li>
							<li>
								<Link
									href="/industries/manufacturing"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									Manufacturing
								</Link>
							</li>
							<li>
								<Link
									href="/industries/healthcare"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									Healthcare
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h3 className="font-semibold mb-4">Company</h3>
						<ul className="space-y-3 text-sm">
							<li>
								<Link
									href="/about"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									About
								</Link>
							</li>
							<li>
								<Link
									href="/custom-solutions"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									Custom Solutions
								</Link>
							</li>
							<li>
								<Link
									href="/contact"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									Contact
								</Link>
							</li>
							<li>
								<Link
									href="/demo"
									className="text-muted-foreground hover:text-foreground transition-colors"
								>
									Request Demo
								</Link>
							</li>
						</ul>
					</div>
				</div>

				<div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
					<p className="text-sm text-muted-foreground">
						© {new Date().getFullYear()} BetterBrain. All rights reserved.
					</p>
					<div className="flex gap-6 text-sm text-muted-foreground">
						<Link
							href="/privacy"
							className="hover:text-foreground transition-colors"
						>
							Privacy Policy
						</Link>
						<Link
							href="/terms"
							className="hover:text-foreground transition-colors"
						>
							Terms of Service
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
}
