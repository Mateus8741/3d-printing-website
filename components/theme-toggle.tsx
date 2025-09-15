"use client";

import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
	const [mounted, setMounted] = useState(false);
	const { theme, setTheme } = useTheme();

	useEffect(() => {
		setMounted(true);
	}, []);

	if (!mounted) {
		return (
			<Button
				variant="outline"
				size="sm"
				className="w-9 h-9 p-0"
				aria-label="Alternar tema"
			>
				<Sun className="h-4 w-4" />
			</Button>
		);
	}

	const handleToggle = () => {
		setTheme(theme === "light" ? "dark" : "light");
	};

	return (
		<Button
			variant="outline"
			size="sm"
			onClick={handleToggle}
			className="w-9 h-9 p-0 hover:bg-muted transition-colors"
			aria-label={`Alternar para modo ${theme === "light" ? "escuro" : "claro"}`}
		>
			{theme === "light" ? (
				<Moon className="h-4 w-4" />
			) : (
				<Sun className="h-4 w-4" />
			)}
		</Button>
	);
}
