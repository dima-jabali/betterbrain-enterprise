import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Mail,
	MessageSquare,
	Phone,
	Sparkles,
	Clock,
	CheckCircle2,
} from "lucide-react";

export default function ContactPage() {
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
							<MessageSquare className="mr-2 h-4 w-4 inline" />
							Get in Touch
						</Badge>
						<h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl text-balance mb-8 bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent leading-tight">
							Let's Talk About Your AI Needs
						</h1>
						<p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
							Whether you are exploring productized solutions or need a custom
							implementation, we would love to hear from you.
						</p>
					</div>
				</div>
			</section>

			{/* Contact Form & Info */}
			<section className="py-24 md:py-40 px-6">
				<div className="container">
					<div className="grid lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
						{/* Contact Form */}
						<div className="lg:col-span-2">
							<Card className="border-2 shadow-xl">
								<CardHeader className="pt-8 px-8 pb-6">
									<CardTitle className="text-3xl mb-2">
										Send Us a Message
									</CardTitle>
									<p className="text-base text-muted-foreground leading-relaxed">
										Fill out the form below and we will get back to you within
										24 hours.
									</p>
								</CardHeader>
								<CardContent className="px-8 pb-8">
									<form className="space-y-6">
										<div className="grid md:grid-cols-2 gap-6">
											<div className="space-y-2">
												<Label htmlFor="firstName" className="text-base">
													First Name *
												</Label>
												<Input
													id="firstName"
													placeholder="John"
													required
													className="h-12 text-base"
												/>
											</div>
											<div className="space-y-2">
												<Label htmlFor="lastName" className="text-base">
													Last Name *
												</Label>
												<Input
													id="lastName"
													placeholder="Doe"
													required
													className="h-12 text-base"
												/>
											</div>
										</div>

										<div className="space-y-2">
											<Label htmlFor="email" className="text-base">
												Work Email *
											</Label>
											<Input
												id="email"
												type="email"
												placeholder="john.doe@company.com"
												required
												className="h-12 text-base"
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="company" className="text-base">
												Company *
											</Label>
											<Input
												id="company"
												placeholder="Your Company Name"
												required
												className="h-12 text-base"
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="phone" className="text-base">
												Phone Number
											</Label>
											<Input
												id="phone"
												type="tel"
												placeholder="+1 (555) 000-0000"
												className="h-12 text-base"
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="interest" className="text-base">
												I'm Interested In *
											</Label>
											<Select>
												<SelectTrigger id="interest" className="h-12 text-base">
													<SelectValue placeholder="Select an option" />
												</SelectTrigger>
												<SelectContent>
													<SelectItem value="productized">
														Productized Solutions
													</SelectItem>
													<SelectItem value="custom">
														Custom Solutions
													</SelectItem>
													<SelectItem value="both">
														Both Productized and Custom
													</SelectItem>
													<SelectItem value="demo">Request a Demo</SelectItem>
													<SelectItem value="other">Other</SelectItem>
												</SelectContent>
											</Select>
										</div>

										<div className="space-y-2">
											<Label htmlFor="industry" className="text-base">
												Industry
											</Label>
											<Select>
												<SelectTrigger id="industry" className="h-12 text-base">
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
											<Label htmlFor="message" className="text-base">
												Message *
											</Label>
											<Textarea
												id="message"
												placeholder="Tell us about your needs and what you're looking to accomplish..."
												rows={6}
												required
												className="text-base resize-none"
											/>
										</div>

										<Button
											type="submit"
											size="lg"
											className="w-full text-base py-6 shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-primary to-secondary"
										>
											<Sparkles className="mr-2 h-5 w-5" />
											Send Message
										</Button>

										<p className="text-sm text-muted-foreground text-center leading-relaxed">
											By submitting this form, you agree to our privacy policy
											and terms of service.
										</p>
									</form>
								</CardContent>
							</Card>
						</div>

						{/* Contact Info */}
						<div className="space-y-6">
							<Card className="border-2 hover:border-primary/30 transition-all hover:shadow-lg">
								<CardHeader className="pt-8 px-6 pb-4">
									<CardTitle className="text-xl">Get in Touch</CardTitle>
								</CardHeader>
								<CardContent className="px-6 pb-8 space-y-6">
									<div className="flex items-start gap-4">
										<div className="p-2 rounded-lg bg-primary/10 shrink-0">
											<Mail className="h-5 w-5 text-primary" />
										</div>
										<div>
											<p className="text-base font-semibold mb-1">Email</p>
											<a
												href="mailto:sales@betterbrain.ai"
												className="text-base text-muted-foreground hover:text-primary transition-colors"
											>
												sales@betterbrain.ai
											</a>
										</div>
									</div>

									<div className="flex items-start gap-4">
										<div className="p-2 rounded-lg bg-secondary/10 shrink-0">
											<Phone className="h-5 w-5 text-secondary" />
										</div>
										<div>
											<p className="text-base font-semibold mb-1">Phone</p>
											<a
												href="tel:+1234567890"
												className="text-base text-muted-foreground hover:text-secondary transition-colors"
											>
												+1 (234) 567-8900
											</a>
										</div>
									</div>

									<div className="flex items-start gap-4">
										<div className="p-2 rounded-lg bg-accent/10 shrink-0">
											<MessageSquare className="h-5 w-5 text-accent" />
										</div>
										<div>
											<p className="text-base font-semibold mb-1">Live Chat</p>
											<p className="text-base text-muted-foreground">
												Available Mon-Fri, 9am-6pm EST
											</p>
										</div>
									</div>
								</CardContent>
							</Card>

							<Card className="border-2 hover:border-accent/30 transition-all hover:shadow-lg bg-gradient-to-br from-accent/5 to-transparent">
								<CardHeader className="pt-8 px-6 pb-4">
									<div className="flex items-center gap-2 mb-2">
										<Clock className="h-5 w-5 text-accent" />
										<Badge variant="secondary">24-Hour Response</Badge>
									</div>
									<CardTitle className="text-xl">What Happens Next?</CardTitle>
								</CardHeader>
								<CardContent className="px-6 pb-8">
									<ol className="space-y-4 text-base text-muted-foreground">
										<li className="flex gap-4">
											<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
												1
											</span>
											<span className="leading-relaxed pt-1">
												We will review your inquiry and respond within 24 hours
											</span>
										</li>
										<li className="flex gap-4">
											<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
												2
											</span>
											<span className="leading-relaxed pt-1">
												Schedule a discovery call to understand your needs
											</span>
										</li>
										<li className="flex gap-4">
											<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
												3
											</span>
											<span className="leading-relaxed pt-1">
												Provide a tailored demo or proposal based on your
												requirements
											</span>
										</li>
									</ol>
								</CardContent>
							</Card>

							<Card className="bg-gradient-to-br from-muted/50 to-muted/20 border-2">
								<CardContent className="p-6">
									<div className="flex items-start gap-3">
										<CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
										<p className="text-base text-muted-foreground leading-relaxed">
											<strong className="text-foreground">
												Enterprise Support:
											</strong>{" "}
											For existing customers needing technical support, please
											contact your dedicated account manager or email
											support@betterbrain.ai
										</p>
									</div>
								</CardContent>
							</Card>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
