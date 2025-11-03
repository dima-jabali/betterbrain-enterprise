import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	CheckCircle2,
	UserPlus,
	FileText,
	Clock,
} from "lucide-react";

export default function BetterHRPage() {
	return (
		<div className="flex flex-col">
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl">
						<Badge variant="secondary" className="mb-4">
							Productized Solution
						</Badge>
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							BetterHR: Intelligent HR Automation
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							Streamline HR workflows from onboarding to offboarding with
							intelligent document processing, automated compliance checks, and
							seamless HRIS integration.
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
									Showing onboarding automation, document processing, and
									compliance tracking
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
							Modernize HR Operations
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Automate repetitive tasks and focus on strategic initiatives
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						<Card>
							<CardHeader>
								<UserPlus className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Fast Onboarding</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Onboard new hires in hours, not days, with automated workflows
									and document collection
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<FileText className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Smart Documents</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Extract data from resumes, forms, and documents automatically
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Clock className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">70% Time Savings</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Reduce administrative burden on HR teams with intelligent
									automation
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CheckCircle2 className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Compliance Built-In</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Ensure compliance with labor laws and company policies
									automatically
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
							Complete HR Lifecycle
						</h2>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
						{[
							{
								title: "Recruitment",
								features: [
									"Resume parsing",
									"Candidate screening",
									"Interview scheduling",
									"Offer letter generation",
								],
							},
							{
								title: "Onboarding",
								features: [
									"Document collection",
									"Background checks",
									"Equipment provisioning",
									"Training assignment",
								],
							},
							{
								title: "Employee Management",
								features: [
									"Performance reviews",
									"Time-off requests",
									"Benefits enrollment",
									"Document storage",
								],
							},
							{
								title: "Compliance",
								features: [
									"I-9 verification",
									"Policy acknowledgment",
									"Training tracking",
									"Audit trails",
								],
							},
							{
								title: "Payroll Support",
								features: [
									"Time tracking",
									"Expense processing",
									"Tax document management",
									"Payroll data sync",
								],
							},
							{
								title: "Offboarding",
								features: [
									"Exit interviews",
									"Asset recovery",
									"Access revocation",
									"Final documentation",
								],
							},
						].map((category) => (
							<Card key={category.title}>
								<CardHeader>
									<CardTitle className="text-lg">{category.title}</CardTitle>
								</CardHeader>
								<CardContent>
									<ul className="space-y-2">
										{category.features.map((feature) => (
											<li
												key={feature}
												className="flex items-start gap-2 text-sm"
											>
												<CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
												<span className="text-muted-foreground">{feature}</span>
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
								title: "Resume Intelligence",
								description:
									"Extract skills, experience, and qualifications from resumes automatically",
							},
							{
								title: "Workflow Automation",
								description:
									"Build custom workflows for any HR process with drag-and-drop builder",
							},
							{
								title: "Employee Self-Service",
								description:
									"Let employees update information and submit requests through portal",
							},
							{
								title: "HRIS Integration",
								description:
									"Sync with Workday, BambooHR, ADP, and other major HRIS platforms",
							},
							{
								title: "Document Management",
								description:
									"Secure storage and retrieval of employee documents with version control",
							},
							{
								title: "Compliance Tracking",
								description:
									"Monitor certifications, training, and compliance requirements",
							},
							{
								title: "Analytics Dashboard",
								description:
									"Track hiring metrics, turnover, and workforce analytics",
							},
							{
								title: "Multi-Location Support",
								description:
									"Handle different policies and requirements across locations",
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
								title: "Growing Companies",
								description:
									"Scale HR operations without proportionally growing the team",
							},
							{
								title: "Multi-Location Businesses",
								description: "Standardize processes across offices and regions",
							},
							{
								title: "High-Volume Hiring",
								description: "Process hundreds of candidates efficiently",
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

			<section className="py-20 md:py-32 bg-primary text-primary-foreground">
				<div className="container">
					<div className="mx-auto max-w-3xl text-center">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
							Transform Your HR Operations
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							See how BetterHR can automate your HR workflows and improve
							employee experience.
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
