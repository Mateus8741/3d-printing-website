import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    CheckCircle,
    Cog,
    Cable as Cube,
    Headphones,
    Palette,
    Shield,
    Zap,
} from "lucide-react";

export function Services() {
	const services = [
		{
			icon: Cube,
			title: "Prototipagem Rápida",
			description:
				"Criamos protótipos funcionais em tempo recorde para validar suas ideias antes da produção em massa.",
			features: [
				"Entrega em 24-48h",
				"Múltiplos materiais",
				"Acabamento profissional",
			],
			highlight: "Mais Popular",
		},
		{
			icon: Cog,
			title: "Peças Funcionais",
			description:
				"Produzimos peças de reposição e componentes funcionais com alta resistência e durabilidade.",
			features: [
				"Materiais técnicos",
				"Tolerâncias precisas",
				"Testes de qualidade",
			],
		},
		{
			icon: Palette,
			title: "Projetos Personalizados",
			description:
				"Desenvolvemos soluções únicas e personalizadas para atender às suas necessidades específicas.",
			features: ["Design exclusivo", "Consultoria técnica", "Múltiplas cores"],
		},
		{
			icon: Zap,
			title: "Produção em Série",
			description:
				"Capacidade para produção em pequena e média escala com consistência e qualidade garantidas.",
			features: [
				"Escala flexível",
				"Controle de qualidade",
				"Prazos garantidos",
			],
		},
		{
			icon: Shield,
			title: "Qualidade Garantida",
			description:
				"Controle rigoroso de qualidade em cada etapa do processo de impressão e acabamento.",
			features: [
				"Inspeção visual",
				"Testes de resistência",
				"Certificação de qualidade",
			],
		},
		{
			icon: Headphones,
			title: "Suporte 24/7",
			description:
				"Acompanhamento contínuo e suporte especializado para todos os seus projetos.",
			features: ["Monitoramento", "Consultoria técnica", "Suporte prioritário"],
		},
	];

	return (
		<section
			id="services"
			className="py-20 lg:py-32 bg-muted/10 dark:bg-muted/5"
		>
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center space-y-6 mb-16">
					<h2 className="text-3xl lg:text-6xl font-bold text-balance">
						Nossos <span className="text-primary">Serviços</span>
					</h2>
					<p className="text-xl text-muted-foreground text-pretty max-w-4xl mx-auto leading-relaxed">
						Oferecemos um conjunto completo de serviços de impressão 3D para
						transformar suas ideias em realidade e impulsionar seu crescimento.
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{services.map((service) => (
						<Card
							key={service.title}
							className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
						>
							{service.highlight && (
								<div className="absolute top-4 right-4 z-10">
									<Badge className="bg-primary text-primary-foreground">
										{service.highlight}
									</Badge>
								</div>
							)}

							<CardHeader className="pb-4">
								<div className="bg-gradient-to-br from-primary/10 to-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:from-primary group-hover:to-accent group-hover:text-primary-foreground transition-all duration-300">
									<service.icon className="h-8 w-8" />
								</div>
								<CardTitle className="text-2xl mb-3">{service.title}</CardTitle>
								<CardDescription className="text-pretty text-base leading-relaxed">
									{service.description}
								</CardDescription>
							</CardHeader>

							<CardContent className="pt-0">
								<ul className="space-y-3">
									{service.features.map((feature) => (
										<li key={feature} className="flex items-center text-sm">
											<CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
											<span className="text-muted-foreground">{feature}</span>
										</li>
									))}
								</ul>
							</CardContent>
						</Card>
					))}
				</div>

				{/* CTA Section */}
				<div className="text-center mt-16">
					<div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 lg:p-12">
						<h3 className="text-2xl lg:text-4xl font-bold mb-4">
							Pronto para Transformar seu Projeto?
						</h3>
						<p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
							Entre em contato conosco hoje mesmo e descubra como podemos ajudar
							você a alcançar seus objetivos com impressão 3D.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<button
								type="button"
								className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
							>
								Começar Projeto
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
			</div>
		</section>
	);
}
