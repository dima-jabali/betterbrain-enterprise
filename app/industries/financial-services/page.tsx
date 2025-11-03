import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	CheckCircle2,
	Building2,
	Shield,
	TrendingUp,
} from "lucide-react";

export default function FinancialServicesPage() {
	return (
		<div className="flex flex-col">
			{/* Hero Section */}
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl">
						<Badge variant="secondary" className="mb-4">
							Industry Solutions
						</Badge>
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							AI Solutions for Financial Services
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							From mortgage origination to compliance monitoring, we power
							critical workflows for banks, insurance companies, and financial
							institutions across Southeast Asia and beyond.
						</p>
						<div className="flex flex-col sm:flex-row gap-4">
							<Button size="lg" asChild>
								<Link href="/demo">
									Request a Demo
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

			{/* Featured Case Study */}
			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="mx-auto max-w-5xl">
						<div className="text-center mb-12">
							<Badge variant="default" className="mb-4">
								Featured Case Study
							</Badge>
							<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
								Complete Mortgage Origination for Major SE Asian Bank
							</h2>
						</div>

						<Card className="border-2">
							<CardContent className="p-8 md:p-12">
								<div className="grid md:grid-cols-2 gap-8 mb-8">
									<div>
										<h3 className="text-xl font-semibold mb-4">
											The Challenge
										</h3>
										<p className="text-muted-foreground leading-relaxed">
											A leading Southeast Asian bank was processing mortgage
											applications manually, taking 15-20 days per application
											with high error rates. They needed to reduce processing
											time while maintaining strict regulatory compliance across
											multiple jurisdictions.
										</p>
									</div>
									<div>
										<h3 className="text-xl font-semibold mb-4">Our Solution</h3>
										<p className="text-muted-foreground leading-relaxed">
											We built a complete mortgage origination workflow
											combining document intelligence, automated underwriting,
											and compliance checks. The system integrates with their
											core banking platform and handles everything from
											application intake to final approval.
										</p>
									</div>
								</div>

								<div className="grid md:grid-cols-3 gap-6 pt-8 border-t">
									<div className="text-center">
										<div className="text-4xl font-bold text-primary mb-2">
											85%
										</div>
										<p className="text-sm text-muted-foreground">
											Faster Processing Time
										</p>
									</div>
									<div className="text-center">
										<div className="text-4xl font-bold text-primary mb-2">
											99.2%
										</div>
										<p className="text-sm text-muted-foreground">
											Accuracy Rate
										</p>
									</div>
									<div className="text-center">
										<div className="text-4xl font-bold text-primary mb-2">
											$2.4M
										</div>
										<p className="text-sm text-muted-foreground">
											Annual Cost Savings
										</p>
									</div>
								</div>

								<div className="mt-8 pt-8 border-t">
									<h3 className="text-xl font-semibold mb-4">
										Key Capabilities
									</h3>
									<div className="grid md:grid-cols-2 gap-4">
										{[
											"Automated document extraction from 20+ document types",
											"Real-time credit scoring and risk assessment",
											"Multi-jurisdiction compliance validation",
											"Automated property valuation integration",
											"Intelligent fraud detection",
											"Seamless core banking system integration",
										].map((capability) => (
											<div key={capability} className="flex items-start gap-2">
												<CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
												<span className="text-sm text-muted-foreground">
													{capability}
												</span>
											</div>
										))}
									</div>
								</div>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Why Financial Services Choose Us */}
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Why Financial Institutions Choose BetterBrain
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							We understand the unique challenges of financial services
						</p>
					</div>

					<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
						<Card>
							<CardHeader>
								<Shield className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">Regulatory Expertise</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Deep understanding of financial regulations including Basel
									III, MiFID II, Dodd-Frank, and local requirements across
									jurisdictions. Built-in compliance checks and audit trails.
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Building2 className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">Enterprise Security</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Bank-grade security with SOC 2 Type II certification,
									encryption at rest and in transit, and comprehensive access
									controls. Deployed on-premise or in your private cloud.
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<TrendingUp className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">Proven at Scale</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Processing millions of transactions monthly for tier-1
									financial institutions. Built to handle peak loads with 99.9%
									uptime SLA and disaster recovery capabilities.
								</p>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Use Cases */}
			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Financial Services Use Cases
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Custom and productized solutions for every financial workflow
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
						{[
							{
								title: "Loan Origination & Underwriting",
								description:
									"Automate mortgage, commercial, and consumer loan processing from application to approval. Extract data from financial documents, verify income and assets, perform credit checks, and generate approval recommendations.",
								solutions: [
									"BetterInvoice",
									"BetterContracts",
									"Custom Workflow",
								],
							},
							{
								title: "KYC & Customer Onboarding",
								description:
									"Streamline customer due diligence with automated identity verification, document validation, and risk screening. Comply with AML regulations while reducing onboarding time from days to hours.",
								solutions: ["BetterCompliance", "Custom Solution"],
							},
							{
								title: "Claims Processing",
								description:
									"Process insurance claims faster with intelligent document analysis, fraud detection, and automated adjudication. Handle health, property, and casualty claims with consistent accuracy.",
								solutions: ["BetterInvoice", "Custom Workflow"],
							},
							{
								title: "Regulatory Reporting",
								description:
									"Automate generation of regulatory reports including stress tests, capital adequacy, and transaction reporting. Ensure accuracy and timeliness while reducing manual effort by 80%.",
								solutions: ["BetterCompliance", "Custom Solution"],
							},
							{
								title: "Trade Finance & Documentation",
								description:
									"Process letters of credit, bills of lading, and trade documents with AI-powered extraction and validation. Reduce processing time and minimize documentary credit risks.",
								solutions: ["BetterContracts", "Custom Workflow"],
							},
							{
								title: "Investment Research & Analysis",
								description:
									"Extract insights from financial reports, earnings calls, and market data. Enable analysts to search across vast document repositories and generate investment recommendations faster.",
								solutions: ["BetterInsights", "Custom Solution"],
							},
						].map((useCase) => (
							<Card key={useCase.title} className="border-2">
								<CardHeader>
									<CardTitle className="text-lg">{useCase.title}</CardTitle>
								</CardHeader>
								<CardContent className="space-y-4">
									<p className="text-sm text-muted-foreground leading-relaxed">
										{useCase.description}
									</p>
									<div className="flex flex-wrap gap-2">
										{useCase.solutions.map((solution) => (
											<Badge key={solution} variant="secondary">
												{solution}
											</Badge>
										))}
									</div>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* Integration Capabilities */}
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Seamless Integration
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Connect with your existing financial systems
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						{[
							"Core Banking Systems",
							"Credit Bureaus",
							"Payment Gateways",
							"Risk Management Platforms",
							"CRM Systems",
							"Document Management",
							"Trading Platforms",
							"Regulatory Reporting Systems",
						].map((integration) => (
							<Card key={integration}>
								<CardContent className="p-6">
									<div className="flex items-center gap-3">
										<CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
										<span className="text-sm font-medium">{integration}</span>
									</div>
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
							Ready to Transform Your Financial Operations?
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							Schedule a consultation to discuss your specific needs and see how
							we can help.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Button size="lg" variant="secondary" asChild>
								<Link href="/demo">
									Request a Demo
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
