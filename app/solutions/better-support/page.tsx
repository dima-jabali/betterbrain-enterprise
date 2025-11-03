import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	ArrowRight,
	CheckCircle2,
	MessageSquare,
	Users,
	TrendingUp,
} from "lucide-react";

export default function BetterSupportPage() {
	return (
		<div className="flex flex-col">
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl">
						<Badge variant="secondary" className="mb-4">
							Productized Solution
						</Badge>
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							BetterSupport: AI-Powered Customer Support
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							Automate customer support with intelligent routing, AI-generated
							responses, and seamless escalation management. Improve response
							times while maintaining quality.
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
									Showing ticket routing, AI response generation, and escalation
									workflows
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
							Transform Customer Support
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Deliver faster, more consistent support at scale
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						<Card>
							<CardHeader>
								<MessageSquare className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Smart Responses</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									AI generates accurate responses based on your knowledge base
									and past tickets
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Users className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Intelligent Routing</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Route tickets to the right team or agent based on content and
									priority
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<TrendingUp className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">80% Automation</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Resolve common inquiries automatically while escalating
									complex issues
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CheckCircle2 className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Quality Control</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Review and approve AI responses before sending to maintain
									quality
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
							How It Works
						</h2>
					</div>

					<div className="max-w-4xl mx-auto space-y-8">
						{[
							{
								step: "01",
								title: "Ticket Intake",
								description:
									"Receive tickets from email, chat, web forms, or API. Automatically categorize and prioritize based on content, sentiment, and customer history.",
							},
							{
								step: "02",
								title: "AI Analysis",
								description:
									"Our AI analyzes the ticket against your knowledge base, past resolutions, and product documentation to understand the issue and generate a response.",
							},
							{
								step: "03",
								title: "Smart Routing",
								description:
									"Simple issues get automated responses. Complex issues are routed to the appropriate specialist with context and suggested solutions.",
							},
							{
								step: "04",
								title: "Continuous Learning",
								description:
									"The system learns from agent feedback and resolutions, continuously improving response quality and routing accuracy.",
							},
						].map((item) => (
							<div key={item.step} className="flex gap-6">
								<div className="flex-shrink-0">
									<div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
										{item.step}
									</div>
								</div>
								<div>
									<h3 className="text-xl font-semibold mb-2">{item.title}</h3>
									<p className="text-muted-foreground leading-relaxed">
										{item.description}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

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
								title: "Multi-Channel Support",
								description:
									"Handle tickets from email, chat, phone, social media, and web forms",
							},
							{
								title: "Knowledge Base Integration",
								description:
									"Connect to existing documentation and automatically suggest articles",
							},
							{
								title: "Sentiment Analysis",
								description:
									"Detect frustrated customers and prioritize or escalate automatically",
							},
							{
								title: "SLA Management",
								description:
									"Track and enforce service level agreements with automated alerts",
							},
							{
								title: "Agent Assist",
								description:
									"Provide agents with suggested responses and relevant context",
							},
							{
								title: "Custom Workflows",
								description:
									"Build complex routing and escalation rules for your processes",
							},
							{
								title: "Analytics & Reporting",
								description:
									"Track resolution times, satisfaction scores, and agent performance",
							},
							{
								title: "CRM Integration",
								description:
									"Sync with Salesforce, Zendesk, Freshdesk, and other platforms",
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
							Ideal For
						</h2>
					</div>

					<div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
						{[
							{
								title: "High-Volume Support",
								description:
									"Handle thousands of tickets daily with consistent quality",
							},
							{
								title: "Technical Support",
								description:
									"Provide accurate technical answers from product documentation",
							},
							{
								title: "Global Operations",
								description:
									"Support customers across time zones and languages",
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
							Elevate Your Customer Experience
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							See how BetterSupport can transform your customer support
							operations.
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
