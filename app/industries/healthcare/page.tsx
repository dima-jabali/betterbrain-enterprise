import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	CheckCircle2,
	Heart,
	Shield,
	FileText,
} from "lucide-react";

export default function HealthcarePage() {
	return (
		<div className="flex flex-col">
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl">
						<Badge variant="secondary" className="mb-4">
							Industry Solutions
						</Badge>
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							AI Solutions for Healthcare
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							Improve patient care, automate administrative tasks, and ensure
							compliance with healthcare regulations while maintaining the
							highest standards of data security.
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
							Healthcare Challenges We Address
						</h2>
					</div>

					<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
						<Card>
							<CardHeader>
								<Heart className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">Administrative Burden</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed mb-4">
									Healthcare providers spend 40% of their time on administrative
									tasks instead of patient care.
								</p>
								<p className="text-sm font-medium">Our Solution:</p>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Automate patient intake, insurance verification, prior
									authorizations, and medical record processing to free up
									clinical staff.
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Shield className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">Compliance & Security</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed mb-4">
									Strict HIPAA requirements and evolving regulations make
									compliance complex and resource-intensive.
								</p>
								<p className="text-sm font-medium">Our Solution:</p>
								<p className="text-sm text-muted-foreground leading-relaxed">
									HIPAA-compliant infrastructure with automated audit trails,
									access controls, and compliance monitoring built-in from day
									one.
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<FileText className="h-12 w-12 text-primary mb-4" />
								<CardTitle className="text-xl">Data Fragmentation</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed mb-4">
									Patient information scattered across multiple systems makes it
									difficult to get a complete picture.
								</p>
								<p className="text-sm font-medium">Our Solution:</p>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Unified search across EHRs, lab systems, imaging, and
									documents. Extract insights from unstructured clinical notes.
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
							Healthcare Use Cases
						</h2>
					</div>

					<div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
						{[
							{
								title: "Patient Intake & Registration",
								description:
									"Automate patient registration, insurance verification, and eligibility checks. Extract information from insurance cards, IDs, and referral documents. Reduce wait times and registration errors.",
								solutions: ["Custom Workflow", "BetterHR"],
							},
							{
								title: "Prior Authorization",
								description:
									"Streamline prior authorization requests with automated form completion, clinical documentation extraction, and submission tracking. Reduce authorization time from days to hours.",
								solutions: ["Custom Solution", "BetterContracts"],
							},
							{
								title: "Medical Records Management",
								description:
									"Extract and index information from medical records, discharge summaries, and clinical notes. Enable fast retrieval of patient history and relevant clinical information.",
								solutions: ["BetterInsights", "Custom Workflow"],
							},
							{
								title: "Claims Processing",
								description:
									"Automate medical billing and claims submission. Validate coding accuracy, identify missing information, and track claim status. Reduce denials and accelerate reimbursement.",
								solutions: ["BetterInvoice", "Custom Solution"],
							},
							{
								title: "Clinical Documentation",
								description:
									"Extract structured data from physician notes, lab reports, and imaging reports. Support clinical decision-making with relevant patient information at the point of care.",
								solutions: ["BetterInsights", "Custom Workflow"],
							},
							{
								title: "Regulatory Compliance",
								description:
									"Maintain HIPAA compliance, track quality measures, and prepare for audits. Automate incident reporting, risk assessments, and compliance training documentation.",
								solutions: ["BetterCompliance", "Custom Solution"],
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
							Clinical & Operational Impact
						</h2>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						{[
							{
								metric: "50%",
								description: "Reduction in administrative time",
							},
							{
								metric: "70%",
								description: "Faster prior authorizations",
							},
							{
								metric: "35%",
								description: "Fewer claim denials",
							},
							{
								metric: "100%",
								description: "HIPAA compliance maintained",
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

			{/* Security & Compliance */}
			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Healthcare Security & Compliance
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Built for the strictest healthcare requirements
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
						{[
							{
								title: "HIPAA Compliant",
								description:
									"Full HIPAA compliance with BAA, encryption, and audit logging",
							},
							{
								title: "SOC 2 Type II",
								description:
									"Independently audited security controls and processes",
							},
							{
								title: "Data Encryption",
								description: "End-to-end encryption at rest and in transit",
							},
							{
								title: "Access Controls",
								description:
									"Role-based access with multi-factor authentication",
							},
							{
								title: "Audit Trails",
								description:
									"Complete logging of all data access and modifications",
							},
							{
								title: "Private Deployment",
								description: "On-premise or private cloud deployment options",
							},
						].map((item) => (
							<Card key={item.title}>
								<CardHeader>
									<CardTitle className="text-lg flex items-start gap-2">
										<CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
										{item.title}
									</CardTitle>
								</CardHeader>
								<CardContent>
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
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Healthcare System Integration
						</h2>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						{[
							"EHR Systems (Epic, Cerner)",
							"Practice Management",
							"Lab Information Systems",
							"PACS/Imaging Systems",
							"Revenue Cycle Management",
							"Patient Portals",
							"HL7/FHIR APIs",
							"Clearinghouses",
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
							Transform Healthcare Operations
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							See how healthcare organizations are using BetterBrain to improve
							patient care and operational efficiency.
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
