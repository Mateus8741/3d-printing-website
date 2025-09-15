import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    ArrowRight,
    Award,
    Globe,
    Play,
    Rocket,
    Star,
    Users,
} from "lucide-react";

export function Hero() {
	return (
		<section
			id="home"
			className="relative pt-16 pb-20 lg:pt-24 lg:pb-32 overflow-hidden"
		>
			{/* Background Elements */}
			<div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-background dark:via-muted/10" />
			<div className="absolute top-20 left-10 w-72 h-72 bg-primary/8 dark:bg-primary/5 rounded-full blur-3xl" />
			<div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/8 dark:bg-accent/5 rounded-full blur-3xl" />

			<div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
				<div className="grid lg:grid-cols-2 gap-12 items-center">
					{/* Content */}
					<div className="space-y-8">
						{/* Badge */}
						<div className="flex items-center gap-2">
							<Badge
								variant="secondary"
								className="bg-primary/10 text-primary border-primary/20"
							>
								<Star className="w-3 h-3 mr-1" />
								Avaliado por 390+ clientes
							</Badge>
						</div>

						<div className="space-y-6">
							<h1 className="text-4xl lg:text-7xl font-bold text-balance leading-tight">
								Transformando Ideias em{" "}
								<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
									Realidade 3D
								</span>
							</h1>
							<p className="text-xl text-muted-foreground text-pretty max-w-2xl leading-relaxed">
								Navegue pela inovação com a Voxel3D: Impressões **3D** de alta
								qualidade, com soluções digitais sob medida para o seu sucesso.
							</p>
						</div>

						<div className="flex flex-col sm:flex-row gap-4">
							<Button
								size="lg"
								className="bg-primary hover:bg-primary/90 text-lg px-8 py-6"
							>
								Ver Nossos Trabalhos
								<ArrowRight className="ml-2 h-5 w-5" />
							</Button>
							<Button
								size="lg"
								variant="outline"
								className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent text-lg px-8 py-6"
							>
								<Play className="mr-2 h-5 w-5" />
								Como Funciona
							</Button>
						</div>

						{/* Stats */}
						<div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
							<div className="text-center">
								<div className="text-3xl font-bold text-primary flex items-center justify-center gap-2">
									<Users className="w-6 h-6" />
									390+
								</div>
								<div className="text-sm text-muted-foreground">
									Clientes Satisfeitos
								</div>
							</div>
							<div className="text-center">
								<div className="text-3xl font-bold text-primary flex items-center justify-center gap-2">
									<Globe className="w-6 h-6" />
									20+
								</div>
								<div className="text-sm text-muted-foreground">
									Países Atendidos
								</div>
							</div>
							<div className="text-center">
								<div className="text-3xl font-bold text-primary flex items-center justify-center gap-2">
									<Rocket className="w-6 h-6" />
									500+
								</div>
								<div className="text-sm text-muted-foreground">
									Projetos Concluídos
								</div>
							</div>
							<div className="text-center">
								<div className="text-3xl font-bold text-primary flex items-center justify-center gap-2">
									<Award className="w-6 h-6" />
									5+
								</div>
								<div className="text-sm text-muted-foreground">
									Anos de Experiência
								</div>
							</div>
						</div>
					</div>

					{/* Hero Image */}
					<div className="relative">
						<div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 p-8 shadow-2xl">
							<img
								src="/modern-3d-printer-creating-a-complex-geometric-obj.jpg"
								alt="Impressora 3D moderna criando objeto complexo"
								className="w-full h-full object-cover rounded-2xl"
							/>
						</div>

						{/* Floating Elements */}
						<div className="absolute -top-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl">
							<div className="text-3xl font-bold">3D</div>
							<div className="text-sm opacity-90">Printing</div>
						</div>

						<div className="absolute -bottom-6 -left-6 bg-card border border-border p-6 rounded-2xl shadow-xl">
							<div className="text-sm text-muted-foreground">Precisão</div>
							<div className="text-2xl font-bold text-primary">0.1mm</div>
						</div>

						<div className="absolute top-1/2 -left-8 bg-card border border-border p-4 rounded-xl shadow-lg">
							<div className="text-sm text-muted-foreground">Qualidade</div>
							<div className="text-lg font-bold text-primary">5.0 ⭐</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
