import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	Building2,
	Zap,
	CheckCircle2,
	Sparkles,
	TrendingUp,
	Shield,
	Clock,
} from "lucide-react";

export default function HomePage() {
	return (
		<div className="flex flex-col">
			{/* Hero Section */}
			<section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-24 md:py-14">
				<div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
				<div className="container px-6">
					<div className="mx-auto max-w-5xl text-center">
						<h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl text-balance mb-8 bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent leading-tight">
							Enterprise AI Solutions That Actually Work
						</h1>
						<p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-12">
							BetterBrain builds custom AI solutions combining RAG, enterprise
							search, and agentic workflows to achieve high-quality,
							high-reliability automation tailored to your business processes.
						</p>
						<div className="flex flex-col sm:flex-row gap-5 justify-center">
							<Button
								size="lg"
								asChild
								className="text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all bg-gradient-to-r from-primary to-secondary"
							>
								<Link href="/demo">
									Request a Demo
									<ArrowRight className="ml-2 h-5 w-5" />
								</Link>
							</Button>
							<Button
								size="lg"
								variant="outline"
								asChild
								className="text-lg px-8 py-6 border-2 bg-transparent"
							>
								<Link href="/custom-solutions">Explore Custom Solutions</Link>
							</Button>
						</div>
					</div>
				</div>
			</section>

			{/* Two Approaches Section */}
			<section className="py-24 md:py-40 px-6">
				<div className="container">
					<div className="text-center mb-20">
						<h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6 text-balance">
							Two Ways to Transform Your Business
						</h2>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
							Whether you need a quick deployment or a fully customized
							solution, we have you covered.
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
						{/* Productized Solutions */}
						<Card className="relative overflow-hidden border-2 hover:border-accent/50 transition-all hover:shadow-2xl group">
							<div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-accent/20 to-transparent rounded-bl-[100px]" />
							<div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-accent/10 to-transparent rounded-tr-[80px]" />
							<CardHeader className="pb-6 pt-8 px-8">
								<div className="flex items-center gap-3 mb-4">
									<div className="p-2 rounded-lg bg-accent/10">
										<Zap className="h-7 w-7 text-accent" />
									</div>
									<Badge className="bg-accent text-accent-foreground shadow-sm">
										Quick Launch
									</Badge>
								</div>
								<CardTitle className="text-3xl mb-3">
									Productized Solutions
								</CardTitle>
								<CardDescription className="text-lg leading-relaxed">
									Pre-built AI solutions ready to deploy in weeks, not months
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-6 px-8 pb-8">
								<p className="text-base text-muted-foreground leading-relaxed">
									Our productized solutions are battle-tested workflows designed
									for common enterprise needs. Each solution is customizable to
									your specific requirements while maintaining rapid deployment
									timelines.
								</p>
								<ul className="space-y-4">
									<li className="flex items-start gap-3 text-base">
										<CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-0.5" />
										<span className="leading-relaxed">Deploy in 2-4 weeks</span>
									</li>
									<li className="flex items-start gap-3 text-base">
										<CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-0.5" />
										<span className="leading-relaxed">
											Proven workflows and best practices
										</span>
									</li>
									<li className="flex items-start gap-3 text-base">
										<CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-0.5" />
										<span className="leading-relaxed">
											Configurable to your processes
										</span>
									</li>
									<li className="flex items-start gap-3 text-base">
										<CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-0.5" />
										<span className="leading-relaxed">
											Predictable pricing and timeline
										</span>
									</li>
								</ul>
								<Button
									asChild
									className="w-full text-base py-6 bg-accent hover:bg-accent/90 shadow-lg group-hover:shadow-xl transition-all"
								>
									<Link href="#productized-solutions">
										View Solutions
										<ArrowRight className="ml-2 h-5 w-5" />
									</Link>
								</Button>
							</CardContent>
						</Card>

						{/* Custom Solutions */}
						<Card className="relative overflow-hidden border-2 border-primary/30 hover:border-primary/50 transition-all hover:shadow-2xl group bg-gradient-to-br from-primary/5 to-transparent">
							<div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/20 to-transparent rounded-bl-[100px]" />
							<div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-secondary/10 to-transparent rounded-tr-[80px]" />
							<CardHeader className="pb-6 pt-8 px-8">
								<div className="flex items-center gap-3 mb-4">
									<div className="p-2 rounded-lg bg-primary/10">
										<Building2 className="h-7 w-7 text-primary" />
									</div>
									<Badge variant="default" className="shadow-sm">
										Enterprise Grade
									</Badge>
								</div>
								<CardTitle className="text-3xl mb-3">
									Custom Solutions
								</CardTitle>
								<CardDescription className="text-lg leading-relaxed">
									Bespoke AI systems engineered for your unique workflows
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-6 px-8 pb-8">
								<p className="text-base text-muted-foreground leading-relaxed">
									For complex enterprise needs, we build fully customized AI
									solutions from the ground up. Our proprietary retrieval engine
									and agentic framework adapt to your exact business processes
									and data structures.
								</p>
								<ul className="space-y-4">
									<li className="flex items-start gap-3 text-base">
										<CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
										<span className="leading-relaxed">
											Tailored to your exact requirements
										</span>
									</li>
									<li className="flex items-start gap-3 text-base">
										<CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
										<span className="leading-relaxed">
											Proprietary retrieval and agentic technology
										</span>
									</li>
									<li className="flex items-start gap-3 text-base">
										<CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
										<span className="leading-relaxed">
											Deep integration with existing systems
										</span>
									</li>
									<li className="flex items-start gap-3 text-base">
										<CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
										<span className="leading-relaxed">
											Ongoing optimization and support
										</span>
									</li>
								</ul>
								<Button
									asChild
									variant="default"
									className="w-full text-base py-6 shadow-lg group-hover:shadow-xl transition-all bg-gradient-to-r from-primary to-secondary"
								>
									<Link href="/custom-solutions">
										Learn More
										<ArrowRight className="ml-2 h-5 w-5" />
									</Link>
								</Button>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Productized Solutions Grid */}
			<section
				id="productized-solutions"
				className="py-24 md:py-40 bg-gradient-to-b from-muted/30 to-muted/10 px-6"
			>
				<div className="container">
					<div className="text-center mb-20">
						<Badge variant="outline" className="mb-4 px-4 py-2">
							<Zap className="mr-2 h-4 w-4 inline" />
							Productized Solutions
						</Badge>
						<h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6 text-balance">
							Ready-to-Deploy AI Solutions
						</h2>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
							Battle-tested workflows for common enterprise needs, customizable
							to your requirements
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
						{[
							{
								title: "BetterInvoice",
								description:
									"Automate invoice processing with intelligent data extraction, validation, and approval workflows. Reduce processing time by 90%.",
								href: "/solutions/better-invoice",
								icon: Clock,
								gradient: "from-blue-500/10 to-cyan-500/10",
								iconColor: "text-blue-600",
							},
							{
								title: "BetterContracts",
								description:
									"Extract key terms, identify risks, and manage contract lifecycles with AI-powered analysis and alerts.",
								href: "/solutions/better-contracts",
								icon: Shield,
								gradient: "from-purple-500/10 to-pink-500/10",
								iconColor: "text-purple-600",
							},
							{
								title: "BetterCompliance",
								description:
									"Monitor regulatory changes, automate compliance checks, and maintain audit trails across your organization.",
								href: "/solutions/better-compliance",
								icon: CheckCircle2,
								gradient: "from-green-500/10 to-emerald-500/10",
								iconColor: "text-green-600",
							},
							{
								title: "BetterInsights",
								description:
									"Search across all your structured and unstructured data with our proprietary retrieval engine for instant insights.",
								href: "/solutions/better-insights",
								icon: TrendingUp,
								gradient: "from-orange-500/10 to-red-500/10",
								iconColor: "text-orange-600",
							},
							{
								title: "BetterSupport",
								description:
									"Automate customer support with intelligent routing, response generation, and escalation management.",
								href: "/solutions/better-support",
								icon: Sparkles,
								gradient: "from-indigo-500/10 to-blue-500/10",
								iconColor: "text-indigo-600",
							},
							{
								title: "BetterHR",
								description:
									"Streamline HR workflows from onboarding to offboarding with intelligent document processing and automation.",
								href: "/solutions/better-hr",
								icon: Building2,
								gradient: "from-pink-500/10 to-rose-500/10",
								iconColor: "text-pink-600",
							},
						].map((solution) => {
							const Icon = solution.icon;
							return (
								<Link key={solution.href} href={solution.href}>
									<Card
										className={`h-full transition-all hover:shadow-2xl hover:border-primary/50 hover:-translate-y-1 group bg-gradient-to-br ${solution.gradient}`}
									>
										<CardHeader className="pb-4 pt-8 px-8">
											<div
												className={`p-3 rounded-xl bg-background/80 w-fit mb-4 shadow-sm group-hover:shadow-md transition-shadow`}
											>
												<Icon className={`h-8 w-8 ${solution.iconColor}`} />
											</div>
											<CardTitle className="text-2xl mb-2">
												{solution.title}
											</CardTitle>
										</CardHeader>
										<CardContent className="px-8 pb-8">
											<p className="text-base text-muted-foreground leading-relaxed mb-6">
												{solution.description}
											</p>
											<div className="flex items-center text-base font-semibold text-primary group-hover:gap-3 gap-2 transition-all">
												Learn more
												<ArrowRight className="h-5 w-5" />
											</div>
										</CardContent>
									</Card>
								</Link>
							);
						})}
					</div>
				</div>
			</section>

			{/* Industries Section */}
			<section className="py-24 md:py-40 px-6">
				<div className="container">
					<div className="text-center mb-20">
						<Badge variant="outline" className="mb-4 px-4 py-2">
							<Building2 className="mr-2 h-4 w-4 inline" />
							Industry Expertise
						</Badge>
						<h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6 text-balance">
							Deep Domain Knowledge Across Key Sectors
						</h2>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
							Proven success delivering custom AI solutions for complex
							industry-specific challenges
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
						{[
							{
								title: "Financial Services",
								description:
									"From mortgage origination to compliance monitoring, we power critical workflows for major banks and financial institutions.",
								href: "/industries/financial-services",
								icon: "🏦",
								stats: "Complete mortgage workflow for SE Asian bank",
							},
							{
								title: "Consumer Goods",
								description:
									"Optimize supply chains, automate quality control, and enhance customer experiences for leading CPG brands.",
								href: "/industries/consumer-goods",
								icon: "🛒",
								stats: "90% reduction in processing time",
							},
							{
								title: "Manufacturing",
								description:
									"Streamline operations, predict maintenance needs, and improve quality assurance with AI-powered insights.",
								href: "/industries/manufacturing",
								icon: "🏭",
								stats: "Real-time quality monitoring",
							},
							{
								title: "Healthcare",
								description:
									"Improve patient care, automate administrative tasks, and ensure compliance with healthcare regulations.",
								href: "/industries/healthcare",
								icon: "🏥",
								stats: "HIPAA-compliant workflows",
							},
						].map((industry) => (
							<Link key={industry.href} href={industry.href}>
								<Card className="h-full transition-all hover:shadow-2xl hover:border-primary/50 hover:-translate-y-1 group">
									<CardHeader className="pb-4 pt-8 px-8">
										<div className="text-6xl mb-4">{industry.icon}</div>
										<CardTitle className="text-2xl mb-3">
											{industry.title}
										</CardTitle>
										<Badge variant="secondary" className="w-fit">
											{industry.stats}
										</Badge>
									</CardHeader>
									<CardContent className="px-8 pb-8">
										<p className="text-base text-muted-foreground leading-relaxed mb-6">
											{industry.description}
										</p>
										<div className="flex items-center text-base font-semibold text-primary group-hover:gap-3 gap-2 transition-all">
											View case studies
											<ArrowRight className="h-5 w-5" />
										</div>
									</CardContent>
								</Card>
							</Link>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-24 md:py-40 bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground relative overflow-hidden">
				<div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,rgba(255,255,255,0.3))]" />
				<div className="container px-6 relative">
					<div className="mx-auto max-w-4xl text-center">
						<h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-8 text-balance">
							Ready to Transform Your Enterprise?
						</h2>
						<p className="text-xl leading-relaxed mb-12 opacity-95 max-w-2xl mx-auto">
							Schedule a demo to see how BetterBrain can automate your workflows
							and unlock insights from your data.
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
								<Link href="/contact">Contact Sales</Link>
							</Button>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
