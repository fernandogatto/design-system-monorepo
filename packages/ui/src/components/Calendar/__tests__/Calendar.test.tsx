import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Calendar } from "../Calendar";

describe("Calendar", () => {
  it("renderiza o mês e ano do mês inicial informado", () => {
    render(<Calendar initialMonth={new Date(2026, 2, 1)} />);
    expect(screen.getByText("Março 2026")).toBeInTheDocument();
  });

  it("chama onChange com a data clicada", async () => {
    const onChange = vi.fn();
    render(<Calendar initialMonth={new Date(2026, 2, 1)} onChange={onChange} />);
    await userEvent.click(screen.getByText("15"));
    expect(onChange).toHaveBeenCalledOnce();
    const calledDate: Date = onChange.mock.calls[0][0];
    expect(calledDate.getDate()).toBe(15);
    expect(calledDate.getMonth()).toBe(2);
  });

  it("navega para o próximo mês", async () => {
    render(<Calendar initialMonth={new Date(2026, 2, 1)} />);
    await userEvent.click(screen.getByLabelText("Próximo mês"));
    expect(screen.getByText("Abril 2026")).toBeInTheDocument();
  });

  it("navega para o mês anterior", async () => {
    render(<Calendar initialMonth={new Date(2026, 2, 1)} />);
    await userEvent.click(screen.getByLabelText("Mês anterior"));
    expect(screen.getByText("Fevereiro 2026")).toBeInTheDocument();
  });
});
