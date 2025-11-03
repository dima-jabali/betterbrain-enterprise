import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle2, Zap, Building2 } from "lucide-react";

export default function CustomSolutionsPage() {
	return (
		<div className="flex flex-col">
			{/* Hero Section */}
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl">
						<Badge variant="default" className="mb-4">
							Enterprise Solutions
						</Badge>
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							Custom AI Solutions Built for Your Business
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							When off-the-shelf solutions are not enough, we build bespoke AI
							systems engineered specifically for your unique workflows, data,
							and business requirements.
						</p>
						<div className="flex flex-col sm:flex-row gap-4">
							<Button size="lg" asChild>
								<Link href="/contact">
									Start a Conversation
									<ArrowRight className="ml-2 h-4 w-4" />
								</Link>
							</Button>
							<Button size="lg" variant="outline" asChild>
								<Link href="/demo">View Case Studies</Link>
							</Button>
						</div>
					</div>
				</div>
			</section>

			{/* When You Need Custom */}
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							When You Need a Custom Solution
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Our custom solutions are ideal for complex enterprise needs
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
						{[
							{
								title: "Unique Business Processes",
								description:
									"Your workflows are highly specialized and do not fit standard software patterns. You need AI that understands your specific terminology, rules, and decision-making processes.",
							},
							{
								title: "Complex Data Structures",
								description:
									"Your data spans multiple systems, formats, and sources. You need sophisticated integration and data processing that goes beyond simple document extraction.",
							},
							{
								title: "Regulatory Requirements",
								description:
									"You operate in a highly regulated industry with specific compliance needs. You need solutions that are built with your regulatory framework in mind from day one.",
							},
							{
								title: "Scale & Performance",
								description:
									"You process millions of transactions or documents. You need enterprise-grade infrastructure optimized for your specific volume and performance requirements.",
							},
							{
								title: "Competitive Advantage",
								description:
									"Your AI capabilities are a strategic differentiator. You need proprietary technology that gives you an edge over competitors using generic solutions.",
							},
							{
								title: "Deep Integration",
								description:
									"You need AI deeply embedded in your existing systems and workflows. You require custom APIs, data pipelines, and user interfaces tailored to your environment.",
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
									<p className="text-sm text-muted-foreground leading-relaxed">
										{item.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			{/* Our Process */}
			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Our Custom Development Process
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							A proven methodology for delivering enterprise AI solutions
						</p>
					</div>

					<div className="max-w-4xl mx-auto space-y-8">
						{[
							{
								phase: "01",
								title: "Discovery & Requirements",
								duration: "2-4 weeks",
								description:
									"We start by deeply understanding your business processes, data landscape, and success criteria. We work with your subject matter experts to document workflows, identify pain points, and define measurable objectives.",
							},
							{
								phase: "02",
								title: "Solution Design",
								duration: "2-3 weeks",
								description:
									"Our team designs a custom architecture tailored to your needs. We define data pipelines, AI models, integration points, and user interfaces. You receive detailed technical specifications and a project roadmap.",
							},
							{
								phase: "03",
								title: "Development & Training",
								duration: "8-16 weeks",
								description:
									"We build your solution using our proprietary technology stack. This includes training custom AI models on your data, developing integrations, and creating user interfaces. You receive regular progress updates and demos.",
							},
							{
								phase: "04",
								title: "Testing & Validation",
								duration: "3-4 weeks",
								description:
									"Rigorous testing with your actual data and users. We validate accuracy, performance, and usability. We work with your team to refine the solution based on real-world feedback.",
							},
							{
								phase: "05",
								title: "Deployment & Training",
								duration: "2-3 weeks",
								description:
									"We deploy the solution to your production environment and train your team. This includes comprehensive documentation, user training, and knowledge transfer to your IT team.",
							},
							{
								phase: "06",
								title: "Optimization & Support",
								duration: "Ongoing",
								description:
									"Continuous monitoring and optimization based on usage patterns. We provide ongoing support, regular updates, and enhancements as your needs evolve.",
							},
						].map((item) => (
							<div key={item.phase} className="flex gap-6">
								<div className="flex-shrink-0">
									<div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
										{item.phase}
									</div>
								</div>
								<div className="flex-1">
									<div className="flex items-center justify-between mb-2">
										<h3 className="text-xl font-semibold">{item.title}</h3>
										<Badge variant="secondary">{item.duration}</Badge>
									</div>
									<p className="text-muted-foreground leading-relaxed">
										{item.description}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Custom vs Productized */}
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Custom vs Productized Solutions
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Understanding which approach is right for you
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
						{/* Productized */}
						<Card className="border-2">
							<CardHeader>
								<div className="flex items-center gap-2 mb-2">
									<Zap className="h-6 w-6 text-accent" />
									<Badge>Quick Launch</Badge>
								</div>
								<CardTitle className="text-2xl">
									Productized Solutions
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-4">
								<p className="text-sm text-muted-foreground leading-relaxed">
									Pre-built solutions for common enterprise workflows like
									invoice processing, contract analysis, and compliance
									monitoring.
								</p>
								<div className="space-y-2">
									<p className="text-sm font-semibold">Best For:</p>
									<ul className="space-y-1 text-sm text-muted-foreground">
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
											<span>Standard workflows that match our templates</span>
										</li>
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
											<span>Quick deployment (2-4 weeks)</span>
										</li>
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
											<span>Predictable pricing and timeline</span>
										</li>
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
											<span>Proven workflows and best practices</span>
										</li>
									</ul>
								</div>
								<Button
									asChild
									variant="outline"
									className="w-full bg-transparent"
								>
									<Link href="/#productized-solutions">
										View Productized Solutions
									</Link>
								</Button>
							</CardContent>
						</Card>

						{/* Custom */}
						<Card className="border-2 border-primary/20">
							<CardHeader>
								<div className="flex items-center gap-2 mb-2">
									<Building2 className="h-6 w-6 text-primary" />
									<Badge variant="default">Enterprise Grade</Badge>
								</div>
								<CardTitle className="text-2xl">Custom Solutions</CardTitle>
							</CardHeader>
							<CardContent className="space-y-4">
								<p className="text-sm text-muted-foreground leading-relaxed">
									Bespoke AI systems built from the ground up for your unique
									requirements, data, and workflows.
								</p>
								<div className="space-y-2">
									<p className="text-sm font-semibold">Best For:</p>
									<ul className="space-y-1 text-sm text-muted-foreground">
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
											<span>Unique or complex business processes</span>
										</li>
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
											<span>Strategic competitive advantage</span>
										</li>
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
											<span>Deep system integration required</span>
										</li>
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
											<span>Proprietary technology and IP</span>
										</li>
									</ul>
								</div>
								<Button asChild className="w-full">
									<Link href="/contact">Discuss Custom Solution</Link>
								</Button>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Industry Examples */}
			<section className="py-20 md:py-32 bg-muted/30">
				<div className="container">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
							Custom Solutions by Industry
						</h2>
					</div>

					<div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
						{[
							{
								industry: "Financial Services",
								example: "Complete Mortgage Origination Workflow",
								description:
									"Built a complete mortgage origination system for a major SE Asian bank, handling everything from application intake to final approval with 85% faster processing time.",
								link: "/industries/financial-services",
							},
							{
								industry: "Consumer Goods",
								example: "Multi-Tier Supply Chain Automation",
								description:
									"Automated supplier management, quality control, and compliance documentation across thousands of SKUs and suppliers for a leading CPG brand.",
								link: "/industries/consumer-goods",
							},
							{
								industry: "Manufacturing",
								example: "Predictive Quality Management",
								description:
									"Developed an AI system that analyzes production data, quality reports, and equipment logs to predict defects and optimize maintenance schedules.",
								link: "/industries/manufacturing",
							},
							{
								industry: "Healthcare",
								example: "Clinical Documentation Intelligence",
								description:
									"Created a HIPAA-compliant system that extracts structured data from clinical notes, lab reports, and imaging to support care coordination and billing.",
								link: "/industries/healthcare",
							},
						].map((item) => (
							<Card key={item.industry} className="border-2">
								<CardHeader>
									<Badge variant="secondary" className="w-fit mb-2">
										{item.industry}
									</Badge>
									<CardTitle className="text-lg">{item.example}</CardTitle>
								</CardHeader>
								<CardContent className="space-y-4">
									<p className="text-sm text-muted-foreground leading-relaxed">
										{item.description}
									</p>
									<Button asChild variant="outline" size="sm">
										<Link href={item.link}>
											Learn More
											<ArrowRight className="ml-2 h-3 w-3" />
										</Link>
									</Button>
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
							Ready to Build Your Custom Solution?
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							Let's discuss your unique requirements and how we can build a
							solution that gives you a competitive advantage.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Button size="lg" variant="secondary" asChild>
								<Link href="/contact">
									Start a Conversation
									<ArrowRight className="ml-2 h-4 w-4" />
								</Link>
							</Button>
							<Button
								size="lg"
								variant="outline"
								className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
								asChild
							>
								<Link href="/demo">View Case Studies</Link>
							</Button>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
