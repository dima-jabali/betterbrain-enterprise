import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	CheckCircle2,
	Clock,
	TrendingDown,
	Shield,
} from "lucide-react";

export default function BetterInvoicePage() {
	return (
		<div className="flex flex-col">
			{/* Hero Section */}
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl">
						<Badge variant="secondary" className="mb-4">
							Productized Solution
						</Badge>
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							BetterInvoice: Intelligent Invoice Processing
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							Automate your entire invoice processing workflow with AI-powered
							data extraction, validation, and approval routing. Reduce
							processing time by 90% and eliminate manual data entry errors.
						</p>
						<div className="flex flex-col sm:flex-row gap-4">
							<Button size="lg" asChild>
								<Link href="/demo">
									Watch Demo
									<ArrowRight className="ml-2 h-4 w-4" />
								</Link>
							</Button>
							<Button size="lg" variant="outline" asChild>
								<Link href="/contact">Contact Sales</Link>
							</Button>
						</div>
					</div>
				</div>
			</section>

			{/* Demo Video Section */}
			<section className="py-20 bg-muted/30">
				<div className="container">
					<div className="mx-auto max-w-5xl">
						<div className="aspect-video bg-card rounded-lg border-2 border-border flex items-center justify-center">
							<div className="text-center">
								<div className="text-6xl mb-4">🎥</div>
								<p className="text-muted-foreground">
									Demo video will be embedded here
								</p>
								<p className="text-sm text-muted-foreground mt-2">
									Showing invoice upload, extraction, validation, and approval
									workflow
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Key Benefits */}
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Why BetterInvoice?
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Transform your accounts payable process with enterprise-grade
							automation
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						<Card>
							<CardHeader>
								<Clock className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">90% Faster</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Process invoices in minutes instead of days with automated
									extraction and routing
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<TrendingDown className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">99.5% Accuracy</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Eliminate manual data entry errors with AI-powered validation
									and verification
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Shield className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Full Audit Trail</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Maintain complete compliance with automated tracking and
									documentation
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CheckCircle2 className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Smart Routing</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Automatically route invoices to the right approvers based on
									your business rules
								</p>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* How It Works */}
			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							How It Works
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							A seamless workflow from invoice receipt to payment approval
						</p>
					</div>

					<div className="max-w-4xl mx-auto space-y-8">
						{[
							{
								step: "01",
								title: "Intelligent Capture",
								description:
									"Upload invoices via email, API, or manual upload. Our AI automatically extracts vendor details, line items, amounts, dates, and payment terms from any format - PDFs, images, or scanned documents.",
							},
							{
								step: "02",
								title: "Smart Validation",
								description:
									"Cross-reference extracted data against purchase orders, contracts, and vendor master data. Flag discrepancies, duplicate invoices, and potential fraud automatically.",
							},
							{
								step: "03",
								title: "Automated Routing",
								description:
									"Route invoices to appropriate approvers based on amount thresholds, cost centers, and business rules. Send automated reminders and escalations to keep workflows moving.",
							},
							{
								step: "04",
								title: "Seamless Integration",
								description:
									"Export approved invoices directly to your ERP system (SAP, Oracle, NetSuite, etc.) with all data properly formatted and validated. Maintain complete audit trails.",
							},
						].map((item) => (
							<div key={item.step} className="flex gap-6">
								<div className="flex-shrink-0">
									<div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
										{item.step}
									</div>
								</div>
								<div>
									<h3 className="text-xl font-semibold mb-2">{item.title}</h3>
									<p className="text-muted-foreground leading-relaxed">
										{item.description}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Key Features */}
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Enterprise Features
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Built for the demands of large-scale operations
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
						{[
							{
								title: "Multi-Format Support",
								description:
									"Process invoices from PDFs, images, emails, EDI, and more",
							},
							{
								title: "PO Matching",
								description:
									"Automatic three-way matching with purchase orders and receipts",
							},
							{
								title: "Exception Handling",
								description:
									"Smart workflows for handling discrepancies and special cases",
							},
							{
								title: "Multi-Entity Support",
								description:
									"Handle invoices across multiple legal entities and currencies",
							},
							{
								title: "Custom Approval Workflows",
								description:
									"Configure complex approval chains based on your business rules",
							},
							{
								title: "ERP Integration",
								description:
									"Native connectors for SAP, Oracle, NetSuite, and other major ERPs",
							},
							{
								title: "Analytics Dashboard",
								description:
									"Real-time visibility into processing metrics and bottlenecks",
							},
							{
								title: "Compliance Ready",
								description: "SOC 2, GDPR compliant with complete audit trails",
							},
						].map((feature) => (
							<Card key={feature.title}>
								<CardHeader>
									<CardTitle className="text-lg flex items-start gap-2">
										<CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
										{feature.title}
									</CardTitle>
								</CardHeader>
								<CardContent>
									<p className="text-sm text-muted-foreground">
										{feature.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* Use Cases */}
			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Perfect For
						</h2>
					</div>

					<div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
						{[
							{
								title: "High-Volume Operations",
								description:
									"Process thousands of invoices monthly with consistent accuracy",
							},
							{
								title: "Multi-Location Businesses",
								description:
									"Centralize invoice processing across global operations",
							},
							{
								title: "Complex Approval Chains",
								description:
									"Handle sophisticated approval workflows with ease",
							},
						].map((useCase) => (
							<Card key={useCase.title}>
								<CardHeader>
									<CardTitle className="text-lg">{useCase.title}</CardTitle>
								</CardHeader>
								<CardContent>
									<p className="text-sm text-muted-foreground">
										{useCase.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-20 md:py-32 bg-primary text-primary-foreground">
				<div className="container">
					<div className="mx-auto max-w-3xl text-center">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
							Ready to Automate Your AP Process?
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							See BetterInvoice in action with a personalized demo for your
							team.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Button size="lg" variant="secondary" asChild>
								<Link href="/demo">
									Watch Demo
									<ArrowRight className="ml-2 h-4 w-4" />
								</Link>
							</Button>
							<Button
								size="lg"
								variant="outline"
								className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
								asChild
							>
								<Link href="/contact">Contact Sales</Link>
							</Button>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
