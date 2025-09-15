import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Check, Crown, Star, Zap } from "lucide-react";

export function Pricing() {
	const plans = [
		{
			name: "Starter",
			description: "Perfeito para pequenos projetos e protótipos iniciais",
			price: "A partir de R$ 150",
			period: "por peça",
			icon: Zap,
			popular: false,
			features: [
				"Até 5 peças simples",
				"Material PLA básico",
				"Acabamento padrão",
				"Entrega em 3-5 dias",
				"Suporte por email",
				"Garantia de 30 dias",
				"Arquivo STL incluso",
				"Relatório de qualidade",
			],
			cta: "Começar Agora",
			ctaVariant: "outline" as const,
		},
		{
			name: "Professional",
			description: "Ideal para projetos profissionais e empresas",
			price: "A partir de R$ 350",
			period: "por peça",
			icon: Star,
			popular: true,
			features: [
				"Até 20 peças complexas",
				"Múltiplos materiais (PLA, ABS, PETG)",
				"Acabamento premium",
				"Entrega em 2-3 dias",
				"Suporte prioritário",
				"Garantia de 90 dias",
				"Design assistido",
				"Relatório detalhado",
				"Revisões ilimitadas",
				"Consultoria técnica",
			],
			cta: "Mais Popular",
			ctaVariant: "default" as const,
		},
		{
			name: "Enterprise",
			description: "Soluções completas para grandes volumes",
			price: "Sob consulta",
			period: "",
			icon: Crown,
			popular: false,
			features: [
				"Volume ilimitado",
				"Todos os materiais disponíveis",
				"Acabamento personalizado",
				"Entrega expressa (24h)",
				"Suporte 24/7",
				"Garantia estendida",
				"Design exclusivo",
				"Relatório completo",
				"Dedicated account manager",
				"Consultoria estratégica",
				"Treinamento da equipe",
				"SLA garantido",
			],
			cta: "Fale Conosco",
			ctaVariant: "outline" as const,
		},
	];

	return (
		<section id="pricing" className="py-20 lg:py-32 bg-background">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center space-y-6 mb-16">
					<h2 className="text-3xl lg:text-6xl font-bold text-balance">
						Planos e <span className="text-primary">Preços</span>
					</h2>
					<p className="text-xl text-muted-foreground text-pretty max-w-4xl mx-auto leading-relaxed">
						Oferecemos soluções flexíveis para todos os tipos de projetos. Desde
						protótipos simples até produções em grande escala.
					</p>
				</div>

				<div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
					{plans.map((plan) => (
						<Card
							key={plan.name}
							className={`relative group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
								plan.popular
									? "border-primary shadow-xl scale-105"
									: "hover:border-primary/50"
							}`}
						>
							{plan.popular && (
								<div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
									<Badge className="bg-primary text-primary-foreground px-6 py-2 text-sm font-semibold">
										⭐ Mais Popular
									</Badge>
								</div>
							)}

							<CardHeader className="text-center pb-8">
								<div
									className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${
										plan.popular
											? "bg-primary text-primary-foreground"
											: "bg-primary/10 text-primary"
									}`}
								>
									<plan.icon className="h-8 w-8" />
								</div>

								<CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
								<CardDescription className="text-base mb-6">
									{plan.description}
								</CardDescription>

								<div className="space-y-2">
									<div className="text-4xl font-bold text-primary">
										{plan.price}
									</div>
									{plan.period && (
										<div className="text-sm text-muted-foreground">
											{plan.period}
										</div>
									)}
								</div>
							</CardHeader>

							<CardContent className="pt-0">
								<ul className="space-y-4 mb-8">
									{plan.features.map((feature) => (
										<li key={feature} className="flex items-start text-sm">
											<Check className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
											<span className="text-muted-foreground">{feature}</span>
										</li>
									))}
								</ul>

								<Button
									className={`w-full text-lg py-6 ${
										plan.popular
											? "bg-primary hover:bg-primary/90"
											: "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
									}`}
									variant={plan.ctaVariant}
								>
									{plan.cta}
								</Button>
							</CardContent>
						</Card>
					))}
				</div>

				{/* FAQ Section */}
				<div className="mt-20">
					<h3 className="text-2xl lg:text-4xl font-bold text-center mb-12">
						Dúvidas Frequentes
					</h3>

					<div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
						<div className="space-y-6">
							<div>
								<h4 className="text-lg font-semibold mb-2">
									Quanto tempo leva para entregar?
								</h4>
								<p className="text-muted-foreground">
									Projetos simples: 2-3 dias. Projetos complexos: 5-7 dias. O
									prazo é definido após análise dos requisitos.
								</p>
							</div>

							<div>
								<h4 className="text-lg font-semibold mb-2">
									Vocês fazem manutenção?
								</h4>
								<p className="text-muted-foreground">
									Sim! Oferecemos planos de manutenção mensal e suporte técnico
									para manter seus projetos sempre atualizados.
								</p>
							</div>
						</div>

						<div className="space-y-6">
							<div>
								<h4 className="text-lg font-semibold mb-2">
									Posso customizar um plano?
								</h4>
								<p className="text-muted-foreground">
									Claro! Cada projeto é único. Podemos adaptar qualquer plano às
									suas necessidades específicas.
								</p>
							</div>

							<div>
								<h4 className="text-lg font-semibold mb-2">
									Como funciona o pagamento?
								</h4>
								<p className="text-muted-foreground">
									50% na aprovação do projeto e 50% na entrega final. Aceitamos
									PIX, transferência e cartão de crédito.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
