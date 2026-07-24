import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "../Select";

const options = [
  { value: "br", label: "Brasil" },
  { value: "pt", label: "Portugal" },
  { value: "us", label: "Estados Unidos", disabled: true },
];

describe("Select", () => {
  it("mostra o placeholder quando nada está selecionado", () => {
    render(<Select label="País" options={options} placeholder="Escolha um país" />);
    expect(screen.getByText("Escolha um país")).toBeInTheDocument();
  });

  it("abre a lista de opções ao clicar no trigger", async () => {
    render(<Select label="País" options={options} />);
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(3);
  });

  it("chama onChange com o valor da opção clicada", async () => {
    const onChange = vi.fn();
    render(<Select label="País" options={options} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button"));
    await userEvent.click(screen.getByText("Portugal"));
    expect(onChange).toHaveBeenCalledWith("pt");
  });

  it("não seleciona uma opção desabilitada", async () => {
    const onChange = vi.fn();
    render(<Select label="País" options={options} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button"));
    await userEvent.click(screen.getByText("Estados Unidos"));
    expect(onChange).not.toHaveBeenCalled();
  });
});
