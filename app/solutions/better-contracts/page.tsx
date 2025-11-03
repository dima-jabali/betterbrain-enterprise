import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	CheckCircle2,
	FileText,
	AlertTriangle,
	Calendar,
} from "lucide-react";

export default function BetterContractsPage() {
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
							BetterContracts: AI-Powered Contract Intelligence
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							Extract key terms, identify risks, and manage contract lifecycles
							with intelligent analysis. Never miss a renewal date or
							unfavorable clause again.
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
									Showing contract upload, analysis, risk identification, and
									lifecycle management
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
							Transform Contract Management
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							From analysis to renewal, manage every aspect of your contracts
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						<Card>
							<CardHeader>
								<FileText className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Instant Analysis</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Extract key terms, obligations, and dates from any contract in
									seconds
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<AlertTriangle className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Risk Detection</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Identify unfavorable clauses, liability issues, and compliance
									risks automatically
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Calendar className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Smart Alerts</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Never miss renewal dates, milestones, or obligation deadlines
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CheckCircle2 className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Full Lifecycle</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Manage contracts from creation through execution to renewal
								</p>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* What It Extracts */}
			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Comprehensive Contract Analysis
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Our AI understands contract language and extracts critical
							information
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
						{[
							{
								title: "Key Dates",
								items: [
									"Effective dates",
									"Expiration dates",
									"Renewal deadlines",
									"Milestone dates",
								],
							},
							{
								title: "Financial Terms",
								items: [
									"Payment amounts",
									"Payment schedules",
									"Penalties",
									"Price escalations",
								],
							},
							{
								title: "Obligations",
								items: [
									"Deliverables",
									"Performance metrics",
									"Reporting requirements",
									"Service levels",
								],
							},
							{
								title: "Risk Factors",
								items: [
									"Liability caps",
									"Indemnification",
									"Termination clauses",
									"Non-compete terms",
								],
							},
							{
								title: "Parties & Roles",
								items: [
									"Contracting parties",
									"Authorized signers",
									"Notice contacts",
									"Escalation paths",
								],
							},
							{
								title: "Compliance",
								items: [
									"Regulatory requirements",
									"Data protection",
									"Audit rights",
									"Confidentiality",
								],
							},
						].map((category) => (
							<Card key={category.title}>
								<CardHeader>
									<CardTitle className="text-lg">{category.title}</CardTitle>
								</CardHeader>
								<CardContent>
									<ul className="space-y-2">
										{category.items.map((item) => (
											<li key={item} className="flex items-start gap-2 text-sm">
												<CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
												<span className="text-muted-foreground">{item}</span>
											</li>
										))}
									</ul>
								</CardContent>
							</Card>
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
					</div>

					<div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
						{[
							{
								title: "Clause Library",
								description:
									"Build a library of approved clauses and compare against new contracts",
							},
							{
								title: "Version Control",
								description:
									"Track all contract versions and amendments with complete history",
							},
							{
								title: "Workflow Automation",
								description:
									"Route contracts for review and approval based on risk and value",
							},
							{
								title: "Obligation Tracking",
								description:
									"Monitor and alert on contractual obligations and deliverables",
							},
							{
								title: "Renewal Management",
								description:
									"Automated alerts and workflows for contract renewals and renegotiations",
							},
							{
								title: "Repository Search",
								description:
									"Search across all contracts using natural language queries",
							},
							{
								title: "Redlining & Comparison",
								description:
									"Compare contract versions and identify changes automatically",
							},
							{
								title: "Integration Ready",
								description:
									"Connect with DocuSign, Salesforce, and other enterprise systems",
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
							Ideal For
						</h2>
					</div>

					<div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
						{[
							{
								title: "Legal Teams",
								description:
									"Accelerate contract review and reduce risk exposure",
							},
							{
								title: "Procurement",
								description:
									"Manage vendor contracts and ensure favorable terms",
							},
							{
								title: "Sales Operations",
								description:
									"Track customer contracts and renewal opportunities",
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
							Take Control of Your Contracts
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							See how BetterContracts can transform your contract management
							process.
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
