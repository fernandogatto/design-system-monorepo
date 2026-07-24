import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { XIcon } from "@ds/icons";
import "./Modal.css";

export interface ModalProps {
  /** Controla se o modal está visível. */
  open: boolean;
  /** Chamado ao fechar (botão X, overlay ou tecla ESC). */
  onClose: () => void;
  /** Título exibido no cabeçalho. */
  title?: string;
  /** Conteúdo do corpo do modal. */
  children?: ReactNode;
  /** Conteúdo do rodapé (geralmente ações). */
  footer?: ReactNode;
  /** Fecha ao clicar no overlay. @default true */
  closeOnOverlayClick?: boolean;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  closeOnOverlayClick = true,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    dialogRef.current?.focus();

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="ds-modal-overlay"
      onMouseDown={(e) => {
        if (closeOnOverlayClick && e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="ds-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
      >
        <div className="ds-modal__header">
          {title && <h2 className="ds-modal__title">{title}</h2>}
          <button
            type="button"
            className="ds-modal__close"
            onClick={onClose}
            aria-label="Fechar"
          >
            <XIcon size={18} />
          </button>
        </div>
        <div className="ds-modal__body">{children}</div>
        {footer && <div className="ds-modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}
