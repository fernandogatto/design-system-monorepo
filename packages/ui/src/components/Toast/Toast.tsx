import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { CheckIcon, AlertCircleIcon, XIcon } from "@ds/icons";
import "./Toast.css";

export type ToastVariant = "info" | "success" | "error";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  /** Duração em ms antes de fechar automaticamente. @default 4000 */
  duration?: number;
}

interface ToastContextValue {
  toasts: ToastItem[];
  showToast: (toast: Omit<ToastItem, "id">) => string;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (toast: Omit<ToastItem, "id">) => {
      const id = Math.random().toString(36).slice(2);
      const duration = toast.duration ?? 4000;
      setToasts((prev) => [...prev, { ...toast, id }]);
      if (duration > 0) {
        setTimeout(() => dismissToast(id), duration);
      }
      return id;
    },
    [dismissToast]
  );

  const value = useMemo(
    () => ({ toasts, showToast, dismissToast }),
    [toasts, showToast, dismissToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="ds-toast-viewport" role="region" aria-label="Notificações">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onDismiss={() => dismissToast(toast.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast deve ser usado dentro de um <ToastProvider>");
  return ctx;
}

const icons: Record<ToastVariant, ReactNode> = {
  info: <AlertCircleIcon size={18} />,
  success: <CheckIcon size={18} />,
  error: <AlertCircleIcon size={18} />,
};

function Toast({ toast, onDismiss }: { toast: ToastItem; onDismiss: () => void }) {
  const variant = toast.variant ?? "info";
  return (
    <div className={`ds-toast ds-toast--${variant}`} role="status">
      <span className="ds-toast__icon">{icons[variant]}</span>
      <div className="ds-toast__content">
        <p className="ds-toast__title">{toast.title}</p>
        {toast.description && <p className="ds-toast__description">{toast.description}</p>}
      </div>
      <button
        type="button"
        className="ds-toast__close"
        onClick={onDismiss}
        aria-label="Dispensar notificação"
      >
        <XIcon size={14} />
      </button>
    </div>
  );
}
