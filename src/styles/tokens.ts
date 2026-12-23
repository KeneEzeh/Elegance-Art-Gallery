export const color = {
	ivory: "#F7F5F0",
	charcoal: "#20201E",
	muted: "#77746E",
	mutedInk: "#6A655C",
	gold: "#A58A57",
	border: "#E7E3DA",
	white: "#FFFFFF",
	mat: "#EFECE5",
} as const;

export const font = {
	display: '"Cormorant Garamond", "Times New Roman", serif',
	body: "Montserrat, system-ui, sans-serif",
	size: {
		xs: "0.75rem",
		sm: "0.8125rem",
		md: "0.9375rem",
		lg: "1.125rem",
		xl: "1.375rem",
		xxl: "1.75rem",
	},
	weight: {
		regular: 400,
		medium: 500,
		semibold: 600,
	},
	line: {
		tight: 1.25,
		body: 1.5,
	},
} as const;

export const space = {
	xs: "4px",
	sm: "8px",
	md: "12px",
	lg: "16px",
	xl: "24px",
	xxl: "40px",
} as const;

export const radius = {
	sm: "2px",
	md: "4px",
	lg: "8px",
} as const;

export const shadow = {
	quiet: "0 1px 2px rgba(32, 32, 30, 0.06)",
} as const;

export const breakpoint = {
	tablet: 768,
	desktop: 1024,
} as const;

export const mq = {
	tablet: `@media (min-width: ${breakpoint.tablet}px)`,
	desktop: `@media (min-width: ${breakpoint.desktop}px)`,
} as const;

export const theme = {
	color,
	font,
	space,
	radius,
	shadow,
	breakpoint,
	mq,
} as const;

export type Theme = typeof theme;
