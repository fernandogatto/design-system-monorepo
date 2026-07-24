import { describe, it, expect } from "vitest";
import { colors, spacing, toCssVariables, tokens } from "../index";

describe("tokens", () => {
  it("expõe cores semânticas com valores hex válidos", () => {
    expect(colors.brand.default).toMatch(/^#[0-9a-f]{6}$/i);
    expect(colors.danger.default).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it("expõe uma escala de espaçamento consistente", () => {
    expect(spacing[4]).toBe("1rem");
    expect(spacing[0]).toBe("0");
  });

  it("gera variáveis CSS a partir dos tokens", () => {
    const css = toCssVariables();
    expect(css).toContain(":root {");
    expect(css).toContain("--ds-color-brand-default: #2563eb;");
  });

  it("agrupa tudo em um objeto tokens único", () => {
    expect(tokens.colors).toBe(colors);
  });
});
