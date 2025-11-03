import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	CheckCircle2,
	Package,
	TrendingUp,
	Users,
} from "lucide-react";

export default function ConsumerGoodsPage() {
	return (
		<div className="flex flex-col">
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl">
						<Badge variant="secondary" className="mb-4">
							Industry Solutions
						</Badge>
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							AI Solutions for Consumer Goods & Retail
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							Optimize supply chains, automate quality control, and enhance
							customer experiences for leading CPG brands and retailers
							worldwide.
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

			{/* Key Challenges */}
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Solving Consumer Goods Challenges
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Address the unique operational complexities of CPG and retail
						</p>
					</div>

					<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
						<Card>
							<CardHeader>
								<Package className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">
									Supply Chain Complexity
								</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed mb-4">
									Manage complex multi-tier supply chains with thousands of
									SKUs, suppliers, and distribution channels.
								</p>
								<p className="text-sm font-medium">Our Solution:</p>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Automated document processing for purchase orders, invoices,
									and shipping documents. Real-time visibility across the entire
									supply chain.
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<TrendingUp className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">Quality & Compliance</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed mb-4">
									Ensure product quality and regulatory compliance across
									multiple markets and jurisdictions.
								</p>
								<p className="text-sm font-medium">Our Solution:</p>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Automated quality control documentation, compliance
									monitoring, and audit trail management for food safety and
									product standards.
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Users className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">Customer Experience</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed mb-4">
									Deliver exceptional customer service while managing high
									volumes of inquiries and returns.
								</p>
								<p className="text-sm font-medium">Our Solution:</p>
								<p className="text-sm text-muted-foreground leading-relaxed">
									AI-powered customer support automation, intelligent returns
									processing, and personalized product recommendations.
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
							Consumer Goods Use Cases
						</h2>
					</div>

					<div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
						{[
							{
								title: "Supplier & Vendor Management",
								description:
									"Automate vendor onboarding, contract management, and performance tracking. Process thousands of supplier documents including certifications, quality reports, and compliance documentation.",
								solutions: [
									"BetterContracts",
									"BetterInvoice",
									"BetterCompliance",
								],
							},
							{
								title: "Purchase Order Processing",
								description:
									"Streamline PO creation, approval, and tracking across multiple suppliers and locations. Automatically match POs with invoices and receipts for three-way matching.",
								solutions: ["BetterInvoice", "Custom Workflow"],
							},
							{
								title: "Quality Control Documentation",
								description:
									"Digitize and automate quality inspection reports, lab results, and certification documents. Ensure compliance with food safety standards (HACCP, FDA) and product regulations.",
								solutions: ["BetterCompliance", "Custom Solution"],
							},
							{
								title: "Product Information Management",
								description:
									"Extract and standardize product information from supplier documents, spec sheets, and packaging. Maintain accurate product data across all channels.",
								solutions: ["BetterInsights", "Custom Workflow"],
							},
							{
								title: "Returns & Claims Processing",
								description:
									"Automate returns authorization, damage claims, and warranty processing. Analyze return patterns to identify quality issues and reduce return rates.",
								solutions: ["BetterSupport", "Custom Solution"],
							},
							{
								title: "Promotional Compliance",
								description:
									"Track promotional agreements, validate trade spend, and ensure compliance with retailer requirements. Automate deduction management and dispute resolution.",
								solutions: ["BetterContracts", "Custom Workflow"],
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

			{/* Benefits */}
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Measurable Business Impact
						</h2>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						{[
							{
								metric: "60%",
								description: "Reduction in order processing time",
							},
							{
								metric: "85%",
								description: "Fewer invoice discrepancies",
							},
							{
								metric: "40%",
								description: "Faster supplier onboarding",
							},
							{
								metric: "99%",
								description: "Compliance documentation accuracy",
							},
						].map((item) => (
							<Card key={item.description}>
								<CardContent className="p-6 text-center">
									<div className="text-4xl font-bold text-primary mb-2">
										{item.metric}
									</div>
									<p className="text-sm text-muted-foreground">
										{item.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* Integration */}
			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Integrate with Your Tech Stack
						</h2>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						{[
							"ERP Systems (SAP, Oracle)",
							"E-commerce Platforms",
							"Warehouse Management",
							"Transportation Management",
							"PLM Systems",
							"Quality Management",
							"CRM Platforms",
							"Supplier Portals",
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

			{/* CTA */}
			<section className="py-20 md:py-32 bg-primary text-primary-foreground">
				<div className="container">
					<div className="mx-auto max-w-3xl text-center">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
							Optimize Your Consumer Goods Operations
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							See how leading CPG brands are using BetterBrain to streamline
							operations and reduce costs.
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
