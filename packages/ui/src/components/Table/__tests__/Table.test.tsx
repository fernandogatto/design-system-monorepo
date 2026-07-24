import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Table } from "../Table";
import type { TableColumn } from "../Table";

interface User {
  id: string;
  name: string;
  age: number;
}

const data: User[] = [
  { id: "1", name: "Beatriz", age: 32 },
  { id: "2", name: "André", age: 28 },
];

const columns: TableColumn<User>[] = [
  { key: "name", header: "Nome" },
  { key: "age", header: "Idade", sortable: true, sortFn: (a, b) => a.age - b.age },
];

describe("Table", () => {
  it("renderiza cabeçalhos e linhas", () => {
    render(<Table columns={columns} data={data} rowKey={(row) => row.id} />);
    expect(screen.getByText("Nome")).toBeInTheDocument();
    expect(screen.getByText("Beatriz")).toBeInTheDocument();
    expect(screen.getByText("André")).toBeInTheDocument();
  });

  it("mostra a mensagem de vazio quando não há dados", () => {
    render(<Table columns={columns} data={[]} rowKey={(row) => row.id} />);
    expect(screen.getByText("Nenhum registro encontrado")).toBeInTheDocument();
  });

  it("ordena os dados ao clicar em uma coluna ordenável", async () => {
    render(<Table columns={columns} data={data} rowKey={(row) => row.id} />);
    await userEvent.click(screen.getByRole("button", { name: /Idade/ }));

    const rows = screen.getAllByRole("row").slice(1); // ignora o cabeçalho
    const firstRowCells = within(rows[0]).getAllByRole("cell");
    expect(firstRowCells[0]).toHaveTextContent("André"); // 28 anos vem primeiro (asc)
  });
});
