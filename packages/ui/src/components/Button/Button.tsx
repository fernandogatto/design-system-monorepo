import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Estilo visual do botão. @default 'primary' */
  variant?: ButtonVariant;
  /** Tamanho do botão. @default 'md' */
  size?: ButtonSize;
  /** Mostra um spinner e desabilita o botão. */
  loading?: boolean;
  /** Ícone (ou qualquer nó) exibido antes do texto. */
  leadingIcon?: ReactNode;
  /** Ocupa 100% da largura do container. */
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      leadingIcon,
      fullWidth = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const classes = [
      "ds-button",
      `ds-button--${variant}`,
      `ds-button--${size}`,
      fullWidth ? "ds-button--full" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading && <span className="ds-button__spinner" aria-hidden="true" />}
        {!loading && leadingIcon && (
          <span className="ds-button__icon">{leadingIcon}</span>
        )}
        <span className="ds-button__label">{children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";
