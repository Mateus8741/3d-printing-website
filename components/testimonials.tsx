import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
	const testimonials = [
		{
			name: "Ana Costa",
			role: "CEO, Fashion Store",
			company: "Fashion Store",
			content:
				"O investimento na impressão 3D para nossos protótipos aumentou nossa eficiência em 300% em 6 meses! A qualidade é excepcional.",
			rating: 5,
			avatar: "/placeholder-user.jpg",
			initials: "AC",
		},
		{
			name: "Carlos Santos",
			role: "Diretor, TechStart",
			company: "TechStart",
			content:
				"Equipe excepcional! Entregaram exatamente o que precisávamos dentro do prazo. A precisão das peças é impressionante.",
			rating: 5,
			avatar: "/placeholder-user.jpg",
			initials: "CS",
		},
		{
			name: "Marina Silva",
			role: "Gerente, Local Business",
			company: "Local Business",
			content:
				"Suporte incrível e resultados que superaram nossas expectativas. Recomendo para qualquer projeto que precise de qualidade.",
			rating: 5,
			avatar: "/placeholder-user.jpg",
			initials: "MS",
		},
		{
			name: "Roberto Lima",
			role: "Engenheiro, Indústria 4.0",
			company: "Indústria 4.0",
			content:
				"A capacidade de produzir peças complexas com tolerâncias precisas revolucionou nosso processo de desenvolvimento.",
			rating: 5,
			avatar: "/placeholder-user.jpg",
			initials: "RL",
		},
		{
			name: "Fernanda Oliveira",
			role: "Designer, Creative Studio",
			company: "Creative Studio",
			content:
				"A flexibilidade para criar peças personalizadas nos permitiu explorar designs que antes eram impossíveis de realizar.",
			rating: 5,
			avatar: "/placeholder-user.jpg",
			initials: "FO",
		},
		{
			name: "João Pereira",
			role: "Fundador, StartupTech",
			company: "StartupTech",
			content:
				"O custo-benefício é excelente. Conseguimos validar nossos produtos rapidamente sem investir em moldes caros.",
			rating: 5,
			avatar: "/placeholder-user.jpg",
			initials: "JP",
		},
	];

	return (
		<section
			id="testimonials"
			className="py-20 lg:py-32 bg-muted/5 dark:bg-muted/3"
		>
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center space-y-6 mb-16">
					<h2 className="text-3xl lg:text-6xl font-bold text-balance">
						O que Nossos <span className="text-primary">Clientes</span> Dizem
					</h2>
					<p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto leading-relaxed">
						Mais de 390 clientes confiam em nossos serviços de impressão 3D.
						Veja o que eles têm a dizer sobre nossa qualidade e atendimento.
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{testimonials.map((testimonial) => (
						<Card
							key={testimonial.name}
							className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
						>
							<CardContent className="p-6">
								<div className="flex items-center gap-1 mb-4">
									{Array.from({ length: testimonial.rating }, (_, i) => (
										<Star
											key={`${testimonial.name}-star-${i}`}
											className="w-4 h-4 fill-yellow-400 text-yellow-400"
										/>
									))}
								</div>

								<Quote className="w-8 h-8 text-primary/20 mb-4" />

								<p className="text-muted-foreground mb-6 leading-relaxed">
									"{testimonial.content}"
								</p>

								<div className="flex items-center gap-4">
									<Avatar className="w-12 h-12">
										<AvatarImage
											src={testimonial.avatar}
											alt={testimonial.name}
										/>
										<AvatarFallback className="bg-primary text-primary-foreground font-semibold">
											{testimonial.initials}
										</AvatarFallback>
									</Avatar>

									<div>
										<div className="font-semibold text-foreground">
											{testimonial.name}
										</div>
										<div className="text-sm text-muted-foreground">
											{testimonial.role}
										</div>
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>

				{/* Stats Section */}
				<div className="mt-20">
					<div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 lg:p-12">
						<div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
							<div>
								<div className="text-4xl font-bold text-primary mb-2">390+</div>
								<div className="text-muted-foreground">
									Clientes Satisfeitos
								</div>
							</div>
							<div>
								<div className="text-4xl font-bold text-primary mb-2">500+</div>
								<div className="text-muted-foreground">Projetos Entregues</div>
							</div>
							<div>
								<div className="text-4xl font-bold text-primary mb-2">5.0</div>
								<div className="text-muted-foreground">Avaliação Média</div>
							</div>
							<div>
								<div className="text-4xl font-bold text-primary mb-2">98%</div>
								<div className="text-muted-foreground">Taxa de Satisfação</div>
							</div>
						</div>
					</div>
				</div>

				{/* CTA Section */}
				<div className="text-center mt-16">
					<h3 className="text-2xl lg:text-4xl font-bold mb-4">
						Pronto para Começar Seu Projeto?
					</h3>
					<p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
						Entre em contato conosco agora mesmo e receba uma proposta
						personalizada sem compromisso em até 24 horas.
					</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<button
							type="button"
							className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
						>
							Falar no WhatsApp
						</button>
						<button
							type="button"
							className="border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
						>
							Solicitar Orçamento
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}
