import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "../Input";

describe("Input", () => {
  it("associa o label ao campo via htmlFor/id", () => {
    render(<Input label="E-mail" />);
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
  });

  it("chama onChange conforme o usuário digita", async () => {
    const onChange = vi.fn();
    render(<Input label="Nome" onChange={onChange} />);
    await userEvent.type(screen.getByLabelText("Nome"), "Ana");
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it("exibe a mensagem de erro e marca aria-invalid", () => {
    render(<Input label="Senha" errorMessage="Senha muito curta" />);
    const input = screen.getByLabelText("Senha");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Senha muito curta")).toBeInTheDocument();
  });

  it("exibe o texto de ajuda quando não há erro", () => {
    render(<Input label="CPF" helperText="Somente números" />);
    expect(screen.getByText("Somente números")).toBeInTheDocument();
  });
});
