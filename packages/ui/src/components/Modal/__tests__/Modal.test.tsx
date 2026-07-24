import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "../Modal";

describe("Modal", () => {
  it("não renderiza nada quando open é false", () => {
    render(<Modal open={false} onClose={() => {}} title="Teste" />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renderiza título e conteúdo quando aberto", () => {
    render(
      <Modal open onClose={() => {}} title="Confirmar exclusão">
        Tem certeza?
      </Modal>
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Confirmar exclusão")).toBeInTheDocument();
    expect(screen.getByText("Tem certeza?")).toBeInTheDocument();
  });

  it("chama onClose ao clicar no botão de fechar", async () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="Teste" />);
    await userEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("chama onClose ao pressionar ESC", async () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="Teste" />);
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("chama onClose ao clicar no overlay", async () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="Teste" />);
    const overlay = screen.getByRole("dialog").parentElement!;
    await userEvent.click(overlay);
    expect(onClose).toHaveBeenCalledOnce();
  });
});
