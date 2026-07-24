export * from "./colors";
export * from "./spacing";
export * from "./typography";

import { colors } from "./colors";
import { spacing, radii, shadows } from "./spacing";
import { typography } from "./typography";

export const tokens = { colors, spacing, radii, shadows, typography };

/**
 * Gera um bloco de CSS custom properties (:root) a partir dos tokens,
 * para uso direto em folhas de estilo dos componentes.
 */
export function toCssVariables(): string {
  const lines: string[] = [":root {"];
  const walk = (obj: Record<string, unknown>, prefix: string) => {
    for (const [key, value] of Object.entries(obj)) {
      const varName = `${prefix}-${key}`;
      if (typeof value === "object" && value !== null) {
        walk(value as Record<string, unknown>, varName);
      } else {
        lines.push(`  --${varName}: ${value};`);
      }
    }
  };
  walk(colors as unknown as Record<string, unknown>, "ds-color");
  walk(spacing as unknown as Record<string, unknown>, "ds-space");
  walk(radii as unknown as Record<string, unknown>, "ds-radius");
  walk(shadows as unknown as Record<string, unknown>, "ds-shadow");
  walk(typography.fontSize as unknown as Record<string, unknown>, "ds-font-size");
  lines.push("}");
  return lines.join("\n");
}
