import { ButtonHTMLAttributes } from "react";
import styled, { css } from "styled-components";
import { color, font, radius, space } from "../../styles/tokens";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "md" | "sm";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ButtonVariant;
	size?: ButtonSize;
};

const variantStyles = {
	primary: css`
		background: ${color.charcoal};
		color: ${color.ivory};
		border-color: ${color.charcoal};

		&:hover:not(:disabled) {
			background: ${color.gold};
			border-color: ${color.gold};
			color: ${color.white};
		}
	`,
	secondary: css`
		background: ${color.white};
		color: ${color.charcoal};
		border-color: ${color.border};

		&:hover:not(:disabled) {
			border-color: ${color.gold};
			color: ${color.gold};
		}
	`,
	ghost: css`
		background: transparent;
		color: ${color.charcoal};
		border-color: ${color.charcoal};

		&:hover:not(:disabled) {
			background: ${color.charcoal};
			color: ${color.ivory};
		}
	`,
};

const sizeStyles = {
	md: css`
		padding: ${space.sm} ${space.xl};
		font-size: ${font.size.sm};
		min-height: 40px;
	`,
	sm: css`
		padding: ${space.xs} ${space.md};
		font-size: ${font.size.xs};
		min-height: 32px;
	`,
};

const StyledButton = styled.button<{ $variant: ButtonVariant; $size: ButtonSize }>`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: ${space.sm};
	font-family: ${font.body};
	font-weight: ${font.weight.medium};
	letter-spacing: 0.04em;
	text-transform: none;
	border: 1px solid;
	border-radius: ${radius.sm};
	cursor: pointer;
	transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;

	${({ $variant }) => variantStyles[$variant]}
	${({ $size }) => sizeStyles[$size]}

	&:disabled {
		opacity: 0.55;
		cursor: not-allowed;
	}

	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: 2px;
	}
`;

const Button = ({ variant = "primary", size = "md", type = "button", ...rest }: Props) => {
	return <StyledButton type={type} $variant={variant} $size={size} {...rest} />;
};

export default Button;
