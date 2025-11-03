import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	Target,
	Users,
	Lightbulb,
	Sparkles,
	Shield,
	Zap,
} from "lucide-react";

export default function AboutPage() {
	return (
		<div className="flex flex-col">
			{/* Hero Section */}
			<section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-24 md:py-40">
				<div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
				<div className="container px-6">
					<div className="mx-auto max-w-5xl text-center">
						<Badge
							variant="secondary"
							className="mb-6 px-4 py-2 text-sm font-medium shadow-sm"
						>
							<Sparkles className="mr-2 h-4 w-4 inline" />
							About BetterBrain
						</Badge>
						<h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl text-balance mb-8 bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent leading-tight">
							Building AI Solutions That Actually Work
						</h1>
						<p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8">
							BetterBrain combines cutting-edge AI technology with deep industry
							expertise to deliver custom solutions that solve real business
							problems for enterprises worldwide.
						</p>
					</div>
				</div>
			</section>

			{/* Mission & Approach */}
			<section className="py-24 md:py-40 px-6">
				<div className="container">
					<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
						<Card className="relative overflow-hidden border-2 hover:border-primary/50 transition-all hover:shadow-xl group">
							<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-[80px]" />
							<CardHeader className="pt-8 px-8 pb-4">
								<div className="p-3 rounded-xl bg-primary/10 w-fit mb-4">
									<Target className="h-8 w-8 text-primary" />
								</div>
								<CardTitle className="text-2xl">Our Mission</CardTitle>
							</CardHeader>
							<CardContent className="px-8 pb-8">
								<p className="text-base text-muted-foreground leading-relaxed">
									To make enterprise AI practical and reliable. We believe AI
									should augment human expertise, not replace it. Our solutions
									are designed to work within your existing processes,
									delivering measurable value from day one.
								</p>
							</CardContent>
						</Card>

						<Card className="relative overflow-hidden border-2 hover:border-secondary/50 transition-all hover:shadow-xl group">
							<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-secondary/10 to-transparent rounded-bl-[80px]" />
							<CardHeader className="pt-8 px-8 pb-4">
								<div className="p-3 rounded-xl bg-secondary/10 w-fit mb-4">
									<Lightbulb className="h-8 w-8 text-secondary" />
								</div>
								<CardTitle className="text-2xl">Our Approach</CardTitle>
							</CardHeader>
							<CardContent className="px-8 pb-8">
								<p className="text-base text-muted-foreground leading-relaxed">
									We combine RAG (Retrieval-Augmented Generation), enterprise
									search, and agentic workflows to create high-quality,
									high-reliability solutions. Every implementation is customized
									to your specific processes and data.
								</p>
							</CardContent>
						</Card>

						<Card className="relative overflow-hidden border-2 hover:border-accent/50 transition-all hover:shadow-xl group">
							<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-[80px]" />
							<CardHeader className="pt-8 px-8 pb-4">
								<div className="p-3 rounded-xl bg-accent/10 w-fit mb-4">
									<Users className="h-8 w-8 text-accent" />
								</div>
								<CardTitle className="text-2xl">Our Team</CardTitle>
							</CardHeader>
							<CardContent className="px-8 pb-8">
								<p className="text-base text-muted-foreground leading-relaxed">
									Our team brings together AI researchers, enterprise
									architects, and industry specialists. We have deep expertise
									in financial services, healthcare, manufacturing, and consumer
									goods.
								</p>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* What Makes Us Different */}
			<section className="py-24 md:py-40 bg-gradient-to-b from-muted/30 to-muted/10 px-6">
				<div className="container">
					<div className="text-center mb-20">
						<Badge variant="outline" className="mb-4 px-4 py-2">
							<Shield className="mr-2 h-4 w-4 inline" />
							Our Differentiators
						</Badge>
						<h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6 text-balance">
							What Makes Us Different
						</h2>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
							We are not a one-size-fits-all platform. We build solutions
							tailored to your needs.
						</p>
					</div>

					<div className="max-w-5xl mx-auto space-y-8">
						<Card className="border-2 hover:border-primary/30 transition-all hover:shadow-lg">
							<CardHeader className="pb-4 pt-8 px-8">
								<CardTitle className="text-2xl flex items-center gap-3">
									<div className="p-2 rounded-lg bg-primary/10">
										<Zap className="h-6 w-6 text-primary" />
									</div>
									Proprietary Retrieval Technology
								</CardTitle>
							</CardHeader>
							<CardContent className="px-8 pb-8">
								<p className="text-base text-muted-foreground leading-relaxed">
									Our custom retrieval engine goes beyond standard RAG
									implementations. We have developed proprietary techniques for
									handling structured data within unstructured documents,
									optimizing retrieval for specific domains, and ensuring high
									accuracy even with complex queries. This technology is
									particularly powerful in industries like financial services
									and healthcare where precision is critical.
								</p>
							</CardContent>
						</Card>

						<Card className="border-2 hover:border-secondary/30 transition-all hover:shadow-lg">
							<CardHeader className="pb-4 pt-8 px-8">
								<CardTitle className="text-2xl flex items-center gap-3">
									<div className="p-2 rounded-lg bg-secondary/10">
										<Target className="h-6 w-6 text-secondary" />
									</div>
									Industry-Specific Customization
								</CardTitle>
							</CardHeader>
							<CardContent className="px-8 pb-8">
								<p className="text-base text-muted-foreground leading-relaxed">
									We do not believe in generic AI solutions. Every
									implementation is customized to your industry, processes, and
									data. Whether it is understanding mortgage documents for a
									bank, processing quality reports for a manufacturer, or
									handling medical records for a healthcare provider, we tailor
									our technology to your specific needs.
								</p>
							</CardContent>
						</Card>

						<Card className="border-2 hover:border-accent/30 transition-all hover:shadow-lg">
							<CardHeader className="pb-4 pt-8 px-8">
								<CardTitle className="text-2xl flex items-center gap-3">
									<div className="p-2 rounded-lg bg-accent/10">
										<Shield className="h-6 w-6 text-accent" />
									</div>
									Focus on Reliability
								</CardTitle>
							</CardHeader>
							<CardContent className="px-8 pb-8">
								<p className="text-base text-muted-foreground leading-relaxed">
									Enterprise AI needs to be reliable, not just impressive. We
									prioritize accuracy, consistency, and auditability over flashy
									features. Our solutions include human-in-the-loop workflows
									where appropriate, comprehensive logging, and clear
									explanations of AI decisions. You will always know why the
									system made a particular recommendation.
								</p>
							</CardContent>
						</Card>

						<Card className="border-2 hover:border-primary/30 transition-all hover:shadow-lg">
							<CardHeader className="pb-4 pt-8 px-8">
								<CardTitle className="text-2xl flex items-center gap-3">
									<div className="p-2 rounded-lg bg-primary/10">
										<Sparkles className="h-6 w-6 text-primary" />
									</div>
									Two Deployment Models
								</CardTitle>
							</CardHeader>
							<CardContent className="px-8 pb-8">
								<p className="text-base text-muted-foreground leading-relaxed">
									We offer both productized solutions for common workflows (like
									invoice processing or contract analysis) and fully custom
									solutions for unique enterprise needs. Productized solutions
									can be deployed in weeks, while custom solutions are built
									from the ground up to match your exact requirements. Both
									benefit from our core technology and expertise.
								</p>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Our Technology */}
			<section className="py-24 md:py-40 px-6">
				<div className="container">
					<div className="text-center mb-20">
						<Badge variant="outline" className="mb-4 px-4 py-2">
							<Zap className="mr-2 h-4 w-4 inline" />
							Technology
						</Badge>
						<h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6 text-balance">
							Our Technology Stack
						</h2>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
							Built on proven technologies, enhanced with proprietary
							innovations
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
						<Card className="border-2 hover:border-primary/30 transition-all hover:shadow-xl">
							<CardHeader className="pt-8 px-8 pb-4">
								<CardTitle className="text-2xl">Core Capabilities</CardTitle>
							</CardHeader>
							<CardContent className="px-8 pb-8">
								<ul className="space-y-4 text-base text-muted-foreground">
									<li className="flex items-start gap-3">
										<span className="text-primary font-bold text-xl">•</span>
										<span className="leading-relaxed">
											<strong className="text-foreground">
												RAG & Enterprise Search:
											</strong>{" "}
											Proprietary retrieval engine optimized for enterprise data
										</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-primary font-bold text-xl">•</span>
										<span className="leading-relaxed">
											<strong className="text-foreground">
												Agentic Workflows:
											</strong>{" "}
											Multi-step reasoning and decision-making capabilities
										</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-primary font-bold text-xl">•</span>
										<span className="leading-relaxed">
											<strong className="text-foreground">
												Document Intelligence:
											</strong>{" "}
											Advanced extraction from PDFs, images, and scanned
											documents
										</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-primary font-bold text-xl">•</span>
										<span className="leading-relaxed">
											<strong className="text-foreground">
												Structured Data Handling:
											</strong>{" "}
											Extract and process tables, forms, and structured content
										</span>
									</li>
								</ul>
							</CardContent>
						</Card>

						<Card className="border-2 hover:border-secondary/30 transition-all hover:shadow-xl">
							<CardHeader className="pt-8 px-8 pb-4">
								<CardTitle className="text-2xl">Enterprise Features</CardTitle>
							</CardHeader>
							<CardContent className="px-8 pb-8">
								<ul className="space-y-4 text-base text-muted-foreground">
									<li className="flex items-start gap-3">
										<span className="text-secondary font-bold text-xl">•</span>
										<span className="leading-relaxed">
											<strong className="text-foreground">
												Security & Compliance:
											</strong>{" "}
											SOC 2, HIPAA, GDPR compliant infrastructure
										</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-secondary font-bold text-xl">•</span>
										<span className="leading-relaxed">
											<strong className="text-foreground">Scalability:</strong>{" "}
											Handle millions of documents and transactions
										</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-secondary font-bold text-xl">•</span>
										<span className="leading-relaxed">
											<strong className="text-foreground">Integration:</strong>{" "}
											Connect with existing enterprise systems via APIs
										</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-secondary font-bold text-xl">•</span>
										<span className="leading-relaxed">
											<strong className="text-foreground">
												Deployment Options:
											</strong>{" "}
											Cloud, on-premise, or hybrid deployment
										</span>
									</li>
								</ul>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-24 md:py-40 bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground relative overflow-hidden">
				<div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,rgba(255,255,255,0.3))]" />
				<div className="container px-6 relative">
					<div className="mx-auto max-w-4xl text-center">
						<h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-8 text-balance">
							Let's Build Something Together
						</h2>
						<p className="text-xl leading-relaxed mb-12 opacity-95 max-w-2xl mx-auto">
							Whether you need a productized solution or a fully custom
							implementation, we would love to discuss how we can help transform
							your operations.
						</p>
						<div className="flex flex-col sm:flex-row gap-5 justify-center">
							<Button
								size="lg"
								variant="secondary"
								asChild
								className="text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all"
							>
								<Link href="/demo">
									Request a Demo
									<ArrowRight className="ml-2 h-5 w-5" />
								</Link>
							</Button>
							<Button
								size="lg"
								variant="outline"
								className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all"
								asChild
							>
								<Link href="/contact">Contact Us</Link>
							</Button>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
