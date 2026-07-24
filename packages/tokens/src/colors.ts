// Paleta primitiva
export const primitives = {
  blue: {
    50: "#eff6ff", 100: "#dbeafe", 200: "#bfdbfe", 300: "#93c5fd",
    400: "#60a5fa", 500: "#3b82f6", 600: "#2563eb", 700: "#1d4ed8",
    800: "#1e40af", 900: "#1e3a8a",
  },
  gray: {
    50: "#f9fafb", 100: "#f3f4f6", 200: "#e5e7eb", 300: "#d1d5db",
    400: "#9ca3af", 500: "#6b7280", 600: "#4b5563", 700: "#374151",
    800: "#1f2937", 900: "#111827",
  },
  red: {
    50: "#fef2f2", 100: "#fee2e2", 500: "#ef4444", 600: "#dc2626", 700: "#b91c1c",
  },
  green: {
    50: "#f0fdf4", 100: "#dcfce7", 500: "#22c55e", 600: "#16a34a", 700: "#15803d",
  },
  amber: {
    50: "#fffbeb", 100: "#fef3c7", 500: "#f59e0b", 600: "#d97706",
  },
} as const;

// Tokens semânticos — o que os componentes de fato consomem
export const colors = {
  bg: {
    default: "#ffffff",
    subtle: primitives.gray[50],
    muted: primitives.gray[100],
    inverse: primitives.gray[900],
  },
  border: {
    default: primitives.gray[200],
    strong: primitives.gray[300],
    focus: primitives.blue[500],
  },
  text: {
    default: primitives.gray[900],
    muted: primitives.gray[500],
    inverse: "#ffffff",
    link: primitives.blue[600],
  },
  brand: {
    default: primitives.blue[600],
    hover: primitives.blue[700],
    subtle: primitives.blue[50],
  },
  danger: {
    default: primitives.red[600],
    hover: primitives.red[700],
    subtle: primitives.red[50],
  },
  success: {
    default: primitives.green[600],
    subtle: primitives.green[50],
  },
  warning: {
    default: primitives.amber[500],
    subtle: primitives.amber[50],
  },
} as const;
