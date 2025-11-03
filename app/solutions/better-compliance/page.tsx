import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	CheckCircle2,
	Shield,
	Bell,
	FileCheck,
} from "lucide-react";

export default function BetterCompliancePage() {
	return (
		<div className="flex flex-col">
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl">
						<Badge variant="secondary" className="mb-4">
							Productized Solution
						</Badge>
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							BetterCompliance: Regulatory Compliance Automation
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							Stay ahead of regulatory changes, automate compliance checks, and
							maintain audit-ready documentation across your entire
							organization.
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
									Showing regulatory monitoring, compliance checks, and audit
									trail management
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Comprehensive Compliance Management
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Automate compliance across regulations, policies, and standards
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						<Card>
							<CardHeader>
								<Bell className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Real-Time Monitoring</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Track regulatory changes and assess impact on your operations
									automatically
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<FileCheck className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Automated Checks</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Run compliance checks across documents, processes, and systems
									continuously
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Shield className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Audit Ready</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Maintain complete audit trails with automated documentation
									and evidence collection
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CheckCircle2 className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Policy Enforcement</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Ensure policies are followed with automated workflows and
									controls
								</p>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Supported Regulations
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Pre-configured for major regulatory frameworks
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
						{[
							{
								title: "Financial Services",
								regulations: ["SOX", "Dodd-Frank", "Basel III", "MiFID II"],
							},
							{
								title: "Data Privacy",
								regulations: ["GDPR", "CCPA", "HIPAA", "PIPEDA"],
							},
							{
								title: "Industry Standards",
								regulations: ["ISO 27001", "SOC 2", "PCI DSS", "NIST"],
							},
							{
								title: "Healthcare",
								regulations: ["HIPAA", "HITECH", "FDA 21 CFR Part 11", "GxP"],
							},
							{
								title: "Environmental",
								regulations: ["EPA", "REACH", "RoHS", "WEEE"],
							},
							{
								title: "Employment",
								regulations: ["EEOC", "OSHA", "FLSA", "ADA"],
							},
						].map((category) => (
							<Card key={category.title}>
								<CardHeader>
									<CardTitle className="text-lg">{category.title}</CardTitle>
								</CardHeader>
								<CardContent>
									<ul className="space-y-2">
										{category.regulations.map((reg) => (
											<li key={reg} className="flex items-start gap-2 text-sm">
												<CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
												<span className="text-muted-foreground">{reg}</span>
											</li>
										))}
									</ul>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Key Features
						</h2>
					</div>

					<div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
						{[
							{
								title: "Regulatory Intelligence",
								description:
									"AI-powered monitoring of regulatory changes across jurisdictions",
							},
							{
								title: "Risk Assessment",
								description:
									"Automated risk scoring and impact analysis for compliance gaps",
							},
							{
								title: "Policy Management",
								description:
									"Centralized policy repository with version control and attestation",
							},
							{
								title: "Training & Certification",
								description:
									"Track employee training and certification requirements",
							},
							{
								title: "Incident Management",
								description:
									"Document and manage compliance incidents with root cause analysis",
							},
							{
								title: "Reporting & Analytics",
								description:
									"Executive dashboards and regulatory reports on demand",
							},
							{
								title: "Workflow Automation",
								description:
									"Automate compliance reviews, approvals, and remediation",
							},
							{
								title: "Third-Party Risk",
								description:
									"Monitor vendor compliance and manage third-party risk",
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

			<section className="py-20 md:py-32 bg-primary text-primary-foreground">
				<div className="container">
					<div className="mx-auto max-w-3xl text-center">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
							Stay Compliant, Stay Confident
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							See how BetterCompliance can automate your regulatory compliance
							program.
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
