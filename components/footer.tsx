"use client";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
    ArrowUp,
    Facebook,
    Instagram,
    Linkedin,
    Mail,
    MapPin,
    Phone,
    Youtube,
} from "lucide-react";

export function Footer() {
	const footerLinks = {
		services: [
			{ name: "Prototipagem Rápida", href: "#services" },
			{ name: "Peças Funcionais", href: "#services" },
			{ name: "Projetos Personalizados", href: "#services" },
			{ name: "Produção em Série", href: "#services" },
			{ name: "Qualidade Garantida", href: "#services" },
			{ name: "Suporte 24/7", href: "#services" },
		],
		company: [
			{ name: "Sobre Nós", href: "#about" },
			{ name: "Portfólio", href: "#portfolio" },
			{ name: "Preços", href: "#pricing" },
			{ name: "Depoimentos", href: "#testimonials" },
			{ name: "FAQ", href: "#faq" },
			{ name: "Contato", href: "#contact" },
		],
		support: [
			{ name: "Central de Ajuda", href: "#" },
			{ name: "Suporte Técnico", href: "#" },
			{ name: "Garantia", href: "#" },
			{ name: "Política de Devolução", href: "#" },
			{ name: "Termos de Serviço", href: "#" },
			{ name: "Política de Privacidade", href: "#" },
		],
	};

	const socialLinks = [
		{ icon: Facebook, href: "#", label: "Facebook" },
		{ icon: Instagram, href: "#", label: "Instagram" },
		{ icon: Linkedin, href: "#", label: "LinkedIn" },
		{ icon: Youtube, href: "#", label: "YouTube" },
	];

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<footer className="bg-muted/20 dark:bg-muted/10 border-t border-border relative">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				{/* Main Footer */}
				<div className="py-16">
					<div className="grid lg:grid-cols-5 gap-8">
						{/* Brand */}
						<div className="lg:col-span-2 space-y-6">
							<div className="space-y-2">
								<Logo size="lg" />
								<div className="text-sm text-muted-foreground">
									Transformando ideias em realidade
								</div>
							</div>
							<p className="text-muted-foreground text-pretty leading-relaxed max-w-md">
								Voxel3D é uma empresa especializada na criação de impressões 3D,
								trazendo soluções únicas com o máximo padrão de qualidade e
								precisão.
							</p>

							{/* Contact Info */}
							<div className="space-y-3">
								<div className="flex items-center gap-3 text-sm">
									<MapPin className="w-4 h-4 text-primary" />
									<span className="text-muted-foreground">
										São Paulo, SP - Brasil
									</span>
								</div>
								<div className="flex items-center gap-3 text-sm">
									<Phone className="w-4 h-4 text-primary" />
									<span className="text-muted-foreground">
										+55 (11) 99999-9999
									</span>
								</div>
								<div className="flex items-center gap-3 text-sm">
									<Mail className="w-4 h-4 text-primary" />
									<span className="text-muted-foreground">
										contato@print3dpro.com.br
									</span>
								</div>
							</div>

							{/* Social Links */}
							<div className="flex space-x-4">
								{socialLinks.map((social) => (
									<a
										key={social.label}
										href={social.href}
										aria-label={social.label}
										className="bg-muted p-3 rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
									>
										<social.icon className="h-5 w-5" />
									</a>
								))}
							</div>
						</div>

						{/* Services */}
						<div>
							<h3 className="font-semibold text-lg mb-6">Serviços</h3>
							<ul className="space-y-3">
								{footerLinks.services.map((link) => (
									<li key={link.name}>
										<a
											href={link.href}
											className="text-muted-foreground hover:text-primary transition-colors text-sm"
										>
											{link.name}
										</a>
									</li>
								))}
							</ul>
						</div>

						{/* Company */}
						<div>
							<h3 className="font-semibold text-lg mb-6">Empresa</h3>
							<ul className="space-y-3">
								{footerLinks.company.map((link) => (
									<li key={link.name}>
										<a
											href={link.href}
											className="text-muted-foreground hover:text-primary transition-colors text-sm"
										>
											{link.name}
										</a>
									</li>
								))}
							</ul>
						</div>

						{/* Support */}
						<div>
							<h3 className="font-semibold text-lg mb-6">Suporte</h3>
							<ul className="space-y-3">
								{footerLinks.support.map((link) => (
									<li key={link.name}>
										<a
											href={link.href}
											className="text-muted-foreground hover:text-primary transition-colors text-sm"
										>
											{link.name}
										</a>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>

				{/* Newsletter Section */}
				<div className="py-12 border-t border-border">
					<div className="max-w-4xl mx-auto text-center">
						<h3 className="text-2xl font-bold mb-4">
							Pronto para Começar Seu Projeto?
						</h3>
						<p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
							Entre em contato conosco e receba uma proposta personalizada!
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
							<Button className="bg-primary hover:bg-primary/90 flex-1">
								Iniciar Conversa
							</Button>
							<Button
								variant="outline"
								className="border-primary text-primary hover:bg-primary hover:text-primary-foreground flex-1"
							>
								Solicitar Orçamento
							</Button>
						</div>
					</div>
				</div>

				{/* Bottom Footer */}
				<div className="py-6 border-t border-border">
					<div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
						<div className="text-sm text-muted-foreground">
							© 2020-2025 Voxel3D. Todos os direitos reservados.
						</div>
						<div className="flex space-x-6 text-sm">
							<a
								href="#privacy"
								className="text-muted-foreground hover:text-primary transition-colors"
							>
								Política de Privacidade
							</a>
							<a
								href="#terms"
								className="text-muted-foreground hover:text-primary transition-colors"
							>
								Termos de Uso
							</a>
							<a
								href="#cookies"
								className="text-muted-foreground hover:text-primary transition-colors"
							>
								Cookies
							</a>
						</div>
					</div>
				</div>
			</div>

			{/* Back to Top Button */}
			<Button
				onClick={scrollToTop}
				size="sm"
				className="fixed bottom-8 right-8 bg-primary hover:bg-primary/90 rounded-full p-3 shadow-lg z-50"
				aria-label="Voltar ao topo"
			>
				<ArrowUp className="h-4 w-4" />
			</Button>
		</footer>
	);
}
