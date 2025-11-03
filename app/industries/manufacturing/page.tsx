import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	CheckCircle2,
	Cog,
	FileText,
	AlertCircle,
} from "lucide-react";

export default function ManufacturingPage() {
	return (
		<div className="flex flex-col">
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl">
						<Badge variant="secondary" className="mb-4">
							Industry Solutions
						</Badge>
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							AI Solutions for Manufacturing
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							Streamline operations, predict maintenance needs, and improve
							quality assurance with AI-powered insights for modern
							manufacturing.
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
							Manufacturing Challenges We Solve
						</h2>
					</div>

					<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
						<Card>
							<CardHeader>
								<Cog className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">
									Operational Efficiency
								</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed mb-4">
									Manual processes slow down production, increase errors, and
									limit visibility into operations.
								</p>
								<p className="text-sm font-medium">Our Solution:</p>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Automate work orders, production reports, and quality
									documentation. Real-time insights into production metrics and
									bottlenecks.
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<FileText className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">Documentation Burden</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed mb-4">
									Extensive documentation requirements for quality, compliance,
									and traceability consume valuable time.
								</p>
								<p className="text-sm font-medium">Our Solution:</p>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Automated generation and management of SOPs, inspection
									reports, and compliance documentation with full traceability.
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<AlertCircle className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">Quality & Compliance</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed mb-4">
									Maintaining consistent quality and meeting regulatory
									requirements across complex supply chains.
								</p>
								<p className="text-sm font-medium">Our Solution:</p>
								<p className="text-sm text-muted-foreground leading-relaxed">
									AI-powered quality inspection, automated compliance checks,
									and predictive quality analytics to prevent defects.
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
							Manufacturing Use Cases
						</h2>
					</div>

					<div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
						{[
							{
								title: "Production Documentation",
								description:
									"Automate work orders, batch records, and production reports. Extract data from equipment logs and sensor readings. Maintain complete traceability from raw materials to finished goods.",
								solutions: ["Custom Workflow", "BetterInsights"],
							},
							{
								title: "Quality Control & Inspection",
								description:
									"Digitize inspection checklists, automate defect detection from images, and generate quality reports. Track non-conformances and corrective actions with full audit trails.",
								solutions: ["BetterCompliance", "Custom Solution"],
							},
							{
								title: "Supplier Quality Management",
								description:
									"Process supplier certifications, material test reports, and quality agreements. Automate supplier scorecards and performance tracking. Manage corrective action requests.",
								solutions: ["BetterContracts", "BetterCompliance"],
							},
							{
								title: "Maintenance & Work Orders",
								description:
									"Automate maintenance scheduling, work order generation, and equipment history tracking. Extract insights from maintenance logs to predict failures and optimize schedules.",
								solutions: ["Custom Workflow", "BetterInsights"],
							},
							{
								title: "Regulatory Compliance",
								description:
									"Maintain compliance with ISO, FDA, OSHA, and industry-specific regulations. Automate audit preparation, document control, and training records management.",
								solutions: ["BetterCompliance", "Custom Solution"],
							},
							{
								title: "Bill of Materials Management",
								description:
									"Extract and validate BOMs from engineering drawings and specifications. Track revisions and ensure production uses correct versions. Analyze material usage and costs.",
								solutions: ["BetterInsights", "Custom Workflow"],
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
							Proven Results
						</h2>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						{[
							{
								metric: "45%",
								description: "Reduction in documentation time",
							},
							{
								metric: "30%",
								description: "Fewer quality defects",
							},
							{
								metric: "25%",
								description: "Lower maintenance costs",
							},
							{
								metric: "99.5%",
								description: "Compliance audit success rate",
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

			{/* Industry Standards */}
			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Compliance & Standards
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Pre-configured for major manufacturing standards
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						{[
							"ISO 9001",
							"ISO 13485",
							"AS9100",
							"IATF 16949",
							"FDA 21 CFR Part 11",
							"GMP/GxP",
							"OSHA",
							"Six Sigma",
						].map((standard) => (
							<Card key={standard}>
								<CardContent className="p-6">
									<div className="flex items-center gap-3">
										<CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
										<span className="text-sm font-medium">{standard}</span>
									</div>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* Integration */}
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Manufacturing System Integration
						</h2>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						{[
							"ERP Systems",
							"MES Platforms",
							"PLM Software",
							"QMS Systems",
							"CMMS Tools",
							"SCADA Systems",
							"IoT Sensors",
							"CAD/CAM Software",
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
							Modernize Your Manufacturing Operations
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							Discover how AI can transform your production, quality, and
							compliance processes.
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
