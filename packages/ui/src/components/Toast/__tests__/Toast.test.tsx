import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";
import { ToastProvider, useToast } from "../Toast";

function DemoButton() {
  const { showToast } = useToast();
  return (
    <button
      onClick={() =>
        showToast({ title: "Salvo com sucesso", variant: "success", duration: 1000 })
      }
    >
      Salvar
    </button>
  );
}

describe("Toast", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("exibe um toast ao chamar showToast", () => {
    render(
      <ToastProvider>
        <DemoButton />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
    expect(screen.getByText("Salvo com sucesso")).toBeInTheDocument();
  });

  it("remove o toast automaticamente após a duração informada", () => {
    render(
      <ToastProvider>
        <DemoButton />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
    expect(screen.getByText("Salvo com sucesso")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.queryByText("Salvo com sucesso")).not.toBeInTheDocument();
  });

  it("lança erro se useToast for usado fora do provider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    function Broken() {
      useToast();
      return null;
    }
    expect(() => render(<Broken />)).toThrow();
    consoleError.mockRestore();
  });
});
