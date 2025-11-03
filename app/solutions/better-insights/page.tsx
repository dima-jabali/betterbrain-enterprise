import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle2, Search, Zap, Database } from "lucide-react";

export default function BetterInsightsPage() {
	return (
		<div className="flex flex-col">
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl">
						<Badge variant="secondary" className="mb-4">
							Productized Solution
						</Badge>
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							BetterInsights: Enterprise Search & Analytics
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
							Search across all your structured and unstructured data with our
							proprietary retrieval engine. Get instant answers from documents,
							databases, and systems using natural language.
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
									Showing natural language search, data retrieval, and insight
									generation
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
							Our Proprietary Advantage
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Unlike generic search tools, BetterInsights uses custom retrieval
							technology optimized for your data
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
						<Card>
							<CardHeader>
								<Search className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Smart Retrieval</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Our proprietary engine understands context and retrieves the
									most relevant information
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Database className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Unified Search</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Search across documents, databases, emails, and systems from a
									single interface
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Zap className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Instant Answers</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Get direct answers to questions, not just a list of documents
									to review
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CheckCircle2 className="h-10 w-10 text-primary mb-2" />
								<CardTitle className="text-xl">Structured Data</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground leading-relaxed">
									Extract and understand structured data within unstructured
									documents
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
							What Makes Us Different
						</h2>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							BetterInsights goes beyond traditional enterprise search
						</p>
					</div>

					<div className="max-w-4xl mx-auto space-y-8">
						{[
							{
								title: "Custom Retrieval Workflows",
								description:
									"We tailor our retrieval engine to prioritize the information that matters most to your business. Whether it's financial data, customer information, or technical specifications, we optimize for your specific use cases.",
							},
							{
								title: "Structured Data Intelligence",
								description:
									"Our system identifies and extracts structured data (tables, forms, key-value pairs) within unstructured documents, making it searchable and analyzable. This is critical for industries like finance and healthcare.",
							},
							{
								title: "Multi-Source Integration",
								description:
									"Connect to databases, document repositories, CRMs, ERPs, and more. BetterInsights creates a unified knowledge graph across all your data sources for comprehensive search.",
							},
							{
								title: "Continuous Learning",
								description:
									"The system learns from user interactions and feedback, continuously improving relevance and accuracy for your specific domain and terminology.",
							},
						].map((item, index) => (
							<div key={item.title} className="flex gap-6">
								<div className="flex-shrink-0">
									<div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
										{String(index + 1).padStart(2, "0")}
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
								title: "Natural Language Queries",
								description:
									"Ask questions in plain English and get precise answers",
							},
							{
								title: "Semantic Search",
								description:
									"Find information based on meaning, not just keywords",
							},
							{
								title: "Access Controls",
								description:
									"Respect existing permissions and security policies",
							},
							{
								title: "Citation & Sources",
								description:
									"Every answer includes source documents and citations",
							},
							{
								title: "Analytics Dashboard",
								description:
									"Track search patterns and identify knowledge gaps",
							},
							{
								title: "API Access",
								description: "Embed search capabilities into your applications",
							},
							{
								title: "Multi-Language Support",
								description: "Search across documents in multiple languages",
							},
							{
								title: "Real-Time Indexing",
								description: "New documents are searchable within minutes",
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
							Use Cases
						</h2>
					</div>

					<div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
						{[
							{
								title: "Customer Support",
								description:
									"Help agents find answers instantly from knowledge bases and past tickets",
							},
							{
								title: "Research & Analysis",
								description:
									"Enable analysts to quickly find insights across vast document repositories",
							},
							{
								title: "Compliance & Legal",
								description:
									"Search contracts, policies, and regulations for specific clauses and terms",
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
							Unlock the Value in Your Data
						</h2>
						<p className="text-lg leading-relaxed mb-8 opacity-90">
							See how BetterInsights can transform how your organization finds
							and uses information.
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
