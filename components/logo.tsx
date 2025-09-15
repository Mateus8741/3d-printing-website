import { cn } from "@/lib/utils";

interface LogoProps {
	className?: string;
	size?: "sm" | "md" | "lg";
	variant?: "default" | "minimal";
}

export function Logo({ className, size = "md", variant = "default" }: LogoProps) {
	const sizeClasses = {
		sm: "h-6 w-6",
		md: "h-8 w-8", 
		lg: "h-12 w-12"
	};

	const textSizes = {
		sm: "text-lg",
		md: "text-xl",
		lg: "text-3xl"
	};

	if (variant === "minimal") {
		return (
			<div className={cn("flex items-center space-x-2", className)}>
				<div className={cn(
					"bg-gradient-to-br from-primary to-accent rounded-lg p-2 shadow-lg",
					sizeClasses[size]
				)}>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						className="w-full h-full text-primary-foreground"
						aria-label="Voxel3D Logo"
					>
						<title>Voxel3D Logo</title>
						{/* Voxel cube design */}
						<path
							d="M3 3h6v6H3V3zM15 3h6v6h-6V3zM9 9h6v6H9V9zM3 15h6v6H3v-6zM15 15h6v6h-6v-6z"
							fill="currentColor"
							opacity="0.8"
						/>
						<path
							d="M9 3h6v6H9V3zM3 9h6v6H3V9zM15 9h6v6h-6V9zM9 15h6v6H9v-6z"
							fill="currentColor"
							opacity="0.6"
						/>
						<path
							d="M9 9h6v6H9V9z"
							fill="currentColor"
							opacity="1"
						/>
					</svg>
				</div>
			</div>
		);
	}

	return (
		<div className={cn("flex items-center space-x-3", className)}>
			<div className={cn(
				"bg-gradient-to-br from-primary to-accent rounded-xl p-2.5 shadow-lg relative overflow-hidden",
				sizeClasses[size]
			)}>
				{/* Animated background effect */}
				<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-pulse" />
				
				<svg
					viewBox="0 0 24 24"
					fill="none"
					className="w-full h-full text-primary-foreground relative z-10"
					aria-label="Voxel3D Logo"
				>
					<title>Voxel3D Logo</title>
					{/* Modern voxel cube design */}
					<defs>
						<linearGradient id="voxelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
							<stop offset="0%" stopColor="currentColor" stopOpacity="1" />
							<stop offset="50%" stopColor="currentColor" stopOpacity="0.8" />
							<stop offset="100%" stopColor="currentColor" stopOpacity="0.6" />
						</linearGradient>
					</defs>
					
					{/* Main voxel structure */}
					<g fill="url(#voxelGradient)">
						{/* Base layer */}
						<path d="M3 3h6v6H3V3z" />
						<path d="M15 3h6v6h-6V3z" />
						<path d="M3 15h6v6H3v-6z" />
						<path d="M15 15h6v6h-6v-6z" />
						
						{/* Middle layer */}
						<path d="M9 9h6v6H9V9z" />
						
						{/* Top layer highlights */}
						<path d="M6 6h3v3H6V6z" opacity="0.9" />
						<path d="M15 6h3v3h-3V6z" opacity="0.9" />
						<path d="M6 15h3v3H6v-3z" opacity="0.9" />
						<path d="M15 15h3v3h-3v-3z" opacity="0.9" />
					</g>
					
					{/* 3D effect lines */}
					<g stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.3">
						<path d="M9 3v6M15 3v6M3 9h6M15 9h6M3 15h6M15 15h6" />
					</g>
				</svg>
			</div>
			
			<span className={cn(
				"font-bold text-foreground bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text",
				textSizes[size]
			)}>
				Voxel3D
			</span>
		</div>
	);
}
