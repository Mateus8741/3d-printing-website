"use client";

import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const navItems = [
		{ href: "#home", label: "Início" },
		{ href: "#services", label: "Serviços" },
		{ href: "#portfolio", label: "Portfólio" },
		{ href: "#about", label: "Sobre" },
		{ href: "#contact", label: "Contato" },
	];

	return (
		<header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					{/* Logo */}
					<Logo size="md" />

					{/* Desktop Navigation */}
					<nav className="hidden md:flex items-center space-x-8">
						{navItems.map((item) => (
							<a
								key={item.href}
								href={item.href}
								className="text-muted-foreground hover:text-primary transition-colors duration-200"
							>
								{item.label}
							</a>
						))}
					</nav>

					{/* Theme Toggle & CTA Button */}
					<div className="hidden md:flex items-center space-x-3">
						<ThemeToggle />
						<Button className="bg-primary hover:bg-primary/90">
							Solicitar Orçamento
						</Button>
					</div>

					{/* Mobile Menu Button */}
					<button
						type="button"
						className="md:hidden p-2"
						onClick={() => setIsMenuOpen(!isMenuOpen)}
					>
						{isMenuOpen ? (
							<X className="h-6 w-6 text-foreground" />
						) : (
							<Menu className="h-6 w-6 text-foreground" />
						)}
					</button>
				</div>

				{/* Mobile Navigation */}
				{isMenuOpen && (
					<div className="md:hidden py-4 border-t border-border">
						<nav className="flex flex-col space-y-4">
							{navItems.map((item) => (
								<a
									key={item.href}
									href={item.href}
									className="text-muted-foreground hover:text-primary transition-colors duration-200"
									onClick={() => setIsMenuOpen(false)}
								>
									{item.label}
								</a>
							))}
							<div className="flex items-center justify-between mt-4">
								<ThemeToggle />
								<Button className="bg-primary hover:bg-primary/90">
									Solicitar Orçamento
								</Button>
							</div>
						</nav>
					</div>
				)}
			</div>
		</header>
	);
}
