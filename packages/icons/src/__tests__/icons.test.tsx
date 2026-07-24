import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { CheckIcon, XIcon } from "../index";

describe("icons", () => {
  it("renderiza um ícone com o tamanho padrão", () => {
    const { container } = render(<CheckIcon />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "20");
    expect(svg).toHaveAttribute("height", "20");
  });

  it("aceita um tamanho customizado e props extras", () => {
    const { container } = render(<XIcon size={32} aria-label="fechar" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "32");
    expect(svg).toHaveAttribute("aria-label", "fechar");
  });
});
