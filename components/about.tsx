import { Card, CardContent } from "@/components/ui/card";
import { Award, Clock, Target, Users } from "lucide-react";

export function About() {
	const values = [
		{
			icon: Award,
			title: "Qualidade Premium",
			description:
				"Utilizamos apenas equipamentos de última geração e materiais de alta qualidade para garantir resultados excepcionais.",
		},
		{
			icon: Users,
			title: "Equipe Especializada",
			description:
				"Nossa equipe é formada por profissionais experientes em engenharia, design e tecnologia de impressão 3D.",
		},
		{
			icon: Clock,
			title: "Agilidade",
			description:
				"Processos otimizados e tecnologia avançada nos permitem entregar projetos com rapidez sem comprometer a qualidade.",
		},
		{
			icon: Target,
			title: "Precisão",
			description:
				"Cada projeto é executado com precisão milimétrica, atendendo às especificações mais rigorosas do mercado.",
		},
	];

	return (
		<section id="about" className="py-20 lg:py-32 bg-muted/30">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid lg:grid-cols-2 gap-16 items-center">
					{/* Content */}
					<div className="space-y-8">
						<div className="space-y-4">
							<h2 className="text-3xl lg:text-5xl font-bold text-balance">
								Sobre a <span className="text-primary">Voxel3D</span>
							</h2>
							<p className="text-xl text-muted-foreground text-pretty">
								Somos uma empresa especializada em impressão 3D, dedicada a
								transformar ideias em realidade através de tecnologia de ponta e
								expertise técnica incomparável.
							</p>
						</div>

						<div className="space-y-6">
							<p className="text-muted-foreground text-pretty">
								Fundada em 2018, a Voxel3D nasceu da paixão por inovação e pela
								busca constante pela excelência em impressão 3D. Nossa missão é
								democratizar o acesso à tecnologia de manufatura aditiva,
								oferecendo soluções personalizadas para empresas e indivíduos.
							</p>

							<p className="text-muted-foreground text-pretty">
								Com mais de 500 projetos concluídos e uma taxa de satisfação de
								98%, nos estabelecemos como referência no mercado brasileiro de
								impressão 3D, atendendo desde startups inovadoras até grandes
								corporações.
							</p>
						</div>

						{/* Timeline */}
						<div className="space-y-4">
							<h3 className="text-xl font-semibold">Nossa Jornada</h3>
							<div className="space-y-4">
								<div className="flex items-center space-x-4">
									<div className="w-3 h-3 bg-primary rounded-full" />
									<div>
										<div className="font-medium">2018 - Fundação</div>
										<div className="text-sm text-muted-foreground">
											Início das operações com foco em prototipagem
										</div>
									</div>
								</div>
								<div className="flex items-center space-x-4">
									<div className="w-3 h-3 bg-primary rounded-full" />
									<div>
										<div className="font-medium">2020 - Expansão</div>
										<div className="text-sm text-muted-foreground">
											Ampliação do parque tecnológico e equipe
										</div>
									</div>
								</div>
								<div className="flex items-center space-x-4">
									<div className="w-3 h-3 bg-primary rounded-full" />
									<div>
										<div className="font-medium">2023 - Liderança</div>
										<div className="text-sm text-muted-foreground">
											Reconhecimento como líder em inovação 3D
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Values Grid */}
					<div className="grid sm:grid-cols-2 gap-6">
						{values.map((value, index) => (
							<Card
								key={index}
								className="group hover:shadow-lg transition-all duration-300"
							>
								<CardContent className="p-6 text-center space-y-4">
									<div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
										<value.icon className="h-8 w-8" />
									</div>
									<h3 className="text-lg font-semibold">{value.title}</h3>
									<p className="text-sm text-muted-foreground text-pretty">
										{value.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
