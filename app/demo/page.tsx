import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2 } from "lucide-react";

export default function DemoPage() {
	return (
		<div className="flex flex-col">
			{/* Hero Section */}
			<section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
				<div className="container">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance mb-6">
							See BetterBrain in Action
						</h1>
						<p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
							Schedule a personalized demo to see how our AI solutions can
							transform your operations.
						</p>
					</div>
				</div>
			</section>

			{/* Demo Form & Benefits */}
			<section className="py-20 md:py-32">
				<div className="container">
					<div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
						{/* Demo Request Form */}
						<div className="lg:col-span-2">
							<Card>
								<CardHeader>
									<CardTitle className="text-2xl">Request a Demo</CardTitle>
									<p className="text-sm text-muted-foreground">
										Tell us about your needs and we will prepare a customized
										demonstration.
									</p>
								</CardHeader>
								<CardContent>
									<form className="space-y-6">
										<div className="grid md:grid-cols-2 gap-4">
											<div className="space-y-2">
												<Label htmlFor="firstName">First Name *</Label>
												<Input id="firstName" placeholder="John" required />
											</div>
											<div className="space-y-2">
												<Label htmlFor="lastName">Last Name *</Label>
												<Input id="lastName" placeholder="Doe" required />
											</div>
										</div>

										<div className="space-y-2">
											<Label htmlFor="email">Work Email *</Label>
											<Input
												id="email"
												type="email"
												placeholder="john.doe@company.com"
												required
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="company">Company *</Label>
											<Input
												id="company"
												placeholder="Your Company Name"
												required
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="jobTitle">Job Title *</Label>
											<Input
												id="jobTitle"
												placeholder="e.g., VP of Operations"
												required
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="solution">Which Solution? *</Label>
											<Select>
												<SelectTrigger id="solution">
													<SelectValue placeholder="Select a solution" />
												</SelectTrigger>
												<SelectContent>
													<SelectItem value="invoice">BetterInvoice</SelectItem>
													<SelectItem value="contracts">
														BetterContracts
													</SelectItem>
													<SelectItem value="compliance">
														BetterCompliance
													</SelectItem>
													<SelectItem value="insights">
														BetterInsights
													</SelectItem>
													<SelectItem value="support">BetterSupport</SelectItem>
													<SelectItem value="hr">BetterHR</SelectItem>
													<SelectItem value="custom">
														Custom Solution
													</SelectItem>
													<SelectItem value="multiple">
														Multiple Solutions
													</SelectItem>
												</SelectContent>
											</Select>
										</div>

										<div className="space-y-2">
											<Label htmlFor="industry">Industry *</Label>
											<Select>
												<SelectTrigger id="industry">
													<SelectValue placeholder="Select your industry" />
												</SelectTrigger>
												<SelectContent>
													<SelectItem value="financial">
														Financial Services
													</SelectItem>
													<SelectItem value="consumer">
														Consumer Goods
													</SelectItem>
													<SelectItem value="manufacturing">
														Manufacturing
													</SelectItem>
													<SelectItem value="healthcare">Healthcare</SelectItem>
													<SelectItem value="other">Other</SelectItem>
												</SelectContent>
											</Select>
										</div>

										<div className="space-y-2">
											<Label htmlFor="useCase">
												What are you looking to accomplish? *
											</Label>
											<Textarea
												id="useCase"
												placeholder="Describe your use case, pain points, and what you hope to achieve..."
												rows={5}
												required
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="timeline">Implementation Timeline</Label>
											<Select>
												<SelectTrigger id="timeline">
													<SelectValue placeholder="Select a timeline" />
												</SelectTrigger>
												<SelectContent>
													<SelectItem value="immediate">
														Immediate (within 1 month)
													</SelectItem>
													<SelectItem value="short">1-3 months</SelectItem>
													<SelectItem value="medium">3-6 months</SelectItem>
													<SelectItem value="long">6+ months</SelectItem>
													<SelectItem value="exploring">
														Just exploring
													</SelectItem>
												</SelectContent>
											</Select>
										</div>

										<Button type="submit" size="lg" className="w-full">
											Request Demo
										</Button>

										<p className="text-xs text-muted-foreground text-center">
											By submitting this form, you agree to our privacy policy
											and terms of service.
										</p>
									</form>
								</CardContent>
							</Card>
						</div>

						{/* What to Expect */}
						<div className="space-y-6">
							<Card>
								<CardHeader>
									<CardTitle className="text-lg">What to Expect</CardTitle>
								</CardHeader>
								<CardContent>
									<ul className="space-y-3 text-sm">
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
											<span className="text-muted-foreground">
												<strong className="text-foreground">
													Personalized Demo:
												</strong>{" "}
												We will tailor the demonstration to your specific use
												case and industry
											</span>
										</li>
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
											<span className="text-muted-foreground">
												<strong className="text-foreground">Live Q&A:</strong>{" "}
												Ask questions and see how the solution handles your
												specific scenarios
											</span>
										</li>
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
											<span className="text-muted-foreground">
												<strong className="text-foreground">
													Technical Deep Dive:
												</strong>{" "}
												Optional technical session for your IT team
											</span>
										</li>
										<li className="flex items-start gap-2">
											<CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
											<span className="text-muted-foreground">
												<strong className="text-foreground">
													ROI Discussion:
												</strong>{" "}
												We will help you understand the potential business
												impact
											</span>
										</li>
									</ul>
								</CardContent>
							</Card>

							<Card>
								<CardHeader>
									<CardTitle className="text-lg">Demo Duration</CardTitle>
								</CardHeader>
								<CardContent>
									<p className="text-sm text-muted-foreground leading-relaxed mb-4">
										Demos typically last 45-60 minutes, with time for questions
										and discussion.
									</p>
									<p className="text-sm text-muted-foreground leading-relaxed">
										For custom solutions, we can schedule extended sessions to
										dive deeper into your specific requirements.
									</p>
								</CardContent>
							</Card>

							<Card className="bg-primary text-primary-foreground">
								<CardContent className="p-6">
									<p className="text-sm font-semibold mb-2">
										Prefer to talk first?
									</p>
									<p className="text-sm opacity-90 mb-4">
										Schedule a quick 15-minute call to discuss your needs before
										the demo.
									</p>
									<Button
										variant="secondary"
										size="sm"
										asChild
										className="w-full"
									>
										<Link href="/contact">Schedule a Call</Link>
									</Button>
								</CardContent>
							</Card>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
