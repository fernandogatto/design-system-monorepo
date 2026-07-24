import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { AlertCircleIcon } from "@ds/icons";
import "./Input.css";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Rótulo exibido acima do campo. */
  label?: string;
  /** Texto de ajuda exibido abaixo do campo. */
  helperText?: string;
  /** Mensagem de erro. Quando presente, o campo entra em estado inválido. */
  errorMessage?: string;
  /** Ícone exibido à esquerda do texto digitado. */
  leadingIcon?: ReactNode;
  /** Tamanho do campo. @default 'md' */
  size?: "sm" | "md" | "lg";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      errorMessage,
      leadingIcon,
      size = "md",
      id,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const helperId = `${inputId}-helper`;
    const hasError = Boolean(errorMessage);

    return (
      <div className={["ds-input-field", className ?? ""].filter(Boolean).join(" ")}>
        {label && (
          <label className="ds-input-field__label" htmlFor={inputId}>
            {label}
          </label>
        )}
        <div
          className={[
            "ds-input",
            `ds-input--${size}`,
            hasError ? "ds-input--error" : "",
            disabled ? "ds-input--disabled" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {leadingIcon && <span className="ds-input__icon">{leadingIcon}</span>}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={hasError || undefined}
            aria-describedby={helperText || errorMessage ? helperId : undefined}
            {...props}
          />
        </div>
        {(helperText || errorMessage) && (
          <p
            id={helperId}
            className={hasError ? "ds-input-field__error" : "ds-input-field__helper"}
          >
            {hasError && <AlertCircleIcon size={14} />}
            {errorMessage || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
