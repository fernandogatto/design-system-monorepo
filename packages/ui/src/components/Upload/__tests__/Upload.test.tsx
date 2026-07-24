import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Upload } from "../Upload";

function makeFile(name: string, size: number, type = "text/plain") {
  const file = new File(["a".repeat(size)], name, { type });
  return file;
}

describe("Upload", () => {
  it("renderiza a área de drop com o label padrão", () => {
    render(<Upload />);
    expect(screen.getByText("Arraste arquivos aqui ou clique para selecionar")).toBeInTheDocument();
  });

  it("adiciona um arquivo selecionado via input e chama onFilesChange", async () => {
    const onFilesChange = vi.fn();
    render(<Upload onFilesChange={onFilesChange} />);
    const file = makeFile("relatorio.pdf", 100);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;

    await userEvent.upload(input, file);

    expect(screen.getByText("relatorio.pdf")).toBeInTheDocument();
    expect(onFilesChange).toHaveBeenCalledWith([file]);
  });

  it("remove um arquivo da lista ao clicar em remover", async () => {
    render(<Upload />);
    const file = makeFile("foto.png", 50);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    await userEvent.upload(input, file);

    await userEvent.click(screen.getByRole("button", { name: "Remover foto.png" }));
    expect(screen.queryByText("foto.png")).not.toBeInTheDocument();
  });

  it("exibe erro quando o arquivo excede o tamanho máximo", async () => {
    render(<Upload maxSizeBytes={10} />);
    const file = makeFile("grande.zip", 1000);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    await userEvent.upload(input, file);

    expect(screen.getByText(/excede o tamanho máximo/)).toBeInTheDocument();
    expect(screen.queryByText("grande.zip")).not.toBeInTheDocument();
  });
});
