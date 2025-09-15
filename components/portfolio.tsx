"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, Eye, Heart } from "lucide-react";
import { useState } from "react";

export function Portfolio() {
	const [activeFilter, setActiveFilter] = useState("Todos");

	const categories = [
		"Todos",
		"Prototipagem",
		"Saúde",
		"Arquitetura",
		"Industrial",
		"Design",
		"Ferramentas",
	];

	const projects = [
		{
			title: "Protótipo Automotivo",
			category: "Prototipagem",
			image: "/automotive-3d-printed-prototype-part-with-green-ac.jpg",
			description:
				"Peça de protótipo para indústria automotiva com acabamento premium e tolerâncias precisas.",
			likes: 124,
			views: 892,
			tags: ["Automotivo", "Prototipagem", "Alta Precisão"],
		},
		{
			title: "Componente Médico",
			category: "Saúde",
			image: "/medical-device-3d-printed-component-white-and-gre.jpg",
			description:
				"Dispositivo médico personalizado com certificação de qualidade e biocompatibilidade.",
			likes: 98,
			views: 756,
			tags: ["Médico", "Biocompatível", "Certificado"],
		},
		{
			title: "Peça Arquitetônica",
			category: "Arquitetura",
			image: "/architectural-scale-model-3d-printed-building-with.jpg",
			description:
				"Maquete arquitetônica detalhada para apresentação de projeto com escala 1:100.",
			likes: 156,
			views: 1203,
			tags: ["Arquitetura", "Maquete", "Escala"],
		},
		{
			title: "Componente Industrial",
			category: "Industrial",
			image: "/industrial-3d-printed-gear-component-black-and-gre.jpg",
			description:
				"Engrenagem industrial de alta resistência para maquinário pesado com acabamento especial.",
			likes: 87,
			views: 634,
			tags: ["Industrial", "Alta Resistência", "Engrenagem"],
		},
		{
			title: "Produto Personalizado",
			category: "Design",
			image: "/custom-3d-printed-decorative-object-modern-design-.jpg",
			description:
				"Objeto decorativo personalizado com design exclusivo e acabamento artístico.",
			likes: 203,
			views: 1456,
			tags: ["Design", "Personalizado", "Decorativo"],
		},
		{
			title: "Ferramenta Especializada",
			category: "Ferramentas",
			image: "/specialized-3d-printed-tool-with-ergonomic-design-.jpg",
			description:
				"Ferramenta especializada com design ergonômico otimizado para uso profissional.",
			likes: 142,
			views: 987,
			tags: ["Ferramenta", "Ergonômico", "Especializada"],
		},
		{
			title: "Modelo Anatômico",
			category: "Saúde",
			image: "/medical-device-3d-printed-component-white-and-gre.jpg",
			description:
				"Modelo anatômico detalhado para estudo e demonstração médica com alta fidelidade.",
			likes: 178,
			views: 1123,
			tags: ["Anatomia", "Educação", "Médico"],
		},
		{
			title: "Peça Aeroespacial",
			category: "Industrial",
			image: "/industrial-3d-printed-gear-component-black-and-gre.jpg",
			description:
				"Componente aeroespacial de alta precisão com materiais especiais e certificação.",
			likes: 134,
			views: 856,
			tags: ["Aeroespacial", "Alta Precisão", "Certificado"],
		},
		{
			title: "Escultura Artística",
			category: "Design",
			image: "/custom-3d-printed-decorative-object-modern-design-.jpg",
			description:
				"Escultura artística em 3D com detalhes complexos e acabamento premium.",
			likes: 267,
			views: 1890,
			tags: ["Arte", "Escultura", "Premium"],
		},
	];

	const filteredProjects =
		activeFilter === "Todos"
			? projects
			: projects.filter((project) => project.category === activeFilter);

	return (
		<section
			id="portfolio"
			className="py-20 lg:py-32 bg-muted/15 dark:bg-muted/8"
		>
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center space-y-6 mb-16">
					<h2 className="text-3xl lg:text-6xl font-bold text-balance">
						Nosso <span className="text-primary">Portfólio</span>
					</h2>
					<p className="text-xl text-muted-foreground text-pretty max-w-4xl mx-auto leading-relaxed">
						Conheça alguns dos projetos que desenvolvemos com excelência e
						precisão. Cada trabalho é único e desenvolvido com atenção aos
						mínimos detalhes.
					</p>
				</div>

				{/* Filter Buttons */}
				<div className="flex flex-wrap justify-center gap-4 mb-12">
					{categories.map((category) => (
						<Button
							key={category}
							variant={activeFilter === category ? "default" : "outline"}
							onClick={() => setActiveFilter(category)}
							className={`transition-all duration-300 ${
								activeFilter === category
									? "bg-primary text-primary-foreground"
									: "hover:border-primary hover:text-primary"
							}`}
						>
							{category}
						</Button>
					))}
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{filteredProjects.map((project) => (
						<Card
							key={project.title}
							className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
						>
							<div className="relative overflow-hidden">
								<img
									src={project.image || "/placeholder.svg"}
									alt={project.title}
									className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
								/>

								{/* Overlay */}
								<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

								{/* Action Buttons */}
								<div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
									<div className="flex gap-2">
										<Button
											size="sm"
											variant="secondary"
											className="bg-white/90 hover:bg-white text-black"
										>
											<Eye className="mr-2 h-4 w-4" />
											Ver
										</Button>
										<Button
											size="sm"
											variant="secondary"
											className="bg-white/90 hover:bg-white text-black"
										>
											<Download className="mr-2 h-4 w-4" />
											Baixar
										</Button>
									</div>
								</div>

								{/* Category Badge */}
								<div className="absolute top-4 left-4">
									<Badge className="bg-primary text-primary-foreground">
										{project.category}
									</Badge>
								</div>

								{/* Stats */}
								<div className="absolute bottom-4 right-4 flex gap-4 text-white text-sm">
									<div className="flex items-center gap-1">
										<Heart className="w-4 h-4" />
										{project.likes}
									</div>
									<div className="flex items-center gap-1">
										<Eye className="w-4 h-4" />
										{project.views}
									</div>
								</div>
							</div>

							<CardContent className="p-6">
								<h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
									{project.title}
								</h3>
								<p className="text-muted-foreground text-pretty mb-4 leading-relaxed">
									{project.description}
								</p>

								{/* Tags */}
								<div className="flex flex-wrap gap-2">
									{project.tags.map((tag) => (
										<Badge key={tag} variant="outline" className="text-xs">
											{tag}
										</Badge>
									))}
								</div>
							</CardContent>
						</Card>
					))}
				</div>

				{/* CTA Section */}
				<div className="text-center mt-16">
					<div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 lg:p-12">
						<h3 className="text-2xl lg:text-4xl font-bold mb-4">
							Pronto para Criar Seu Próximo Projeto?
						</h3>
						<p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
							Inspire-se em nossos trabalhos e transforme suas ideias em
							realidade com a qualidade que só a Voxel3D oferece.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Button
								size="lg"
								className="bg-primary hover:bg-primary/90 text-lg px-8 py-6"
							>
								Começar Meu Projeto
							</Button>
							<Button
								size="lg"
								variant="outline"
								className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6"
							>
								Ver Todos os Projetos
							</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
