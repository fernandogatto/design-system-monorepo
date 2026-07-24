import type { Meta, StoryObj } from "@storybook/react";
import { Table } from "./Table";
import type { TableColumn } from "./Table";

interface User {
  id: string;
  name: string;
  email: string;
  age: number;
}

const data: User[] = [
  { id: "1", name: "Beatriz Souza", email: "beatriz@empresa.com", age: 32 },
  { id: "2", name: "André Lima", email: "andre@empresa.com", age: 28 },
  { id: "3", name: "Carla Nunes", email: "carla@empresa.com", age: 41 },
];

const columns: TableColumn<User>[] = [
  { key: "name", header: "Nome" },
  { key: "email", header: "E-mail" },
  { key: "age", header: "Idade", sortable: true, sortFn: (a, b) => a.age - b.age },
];

const meta: Meta<typeof Table> = {
  title: "Componentes/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Tabela de dados genérica com colunas ordenáveis." } },
  },
};
export default meta;

type Story = StoryObj<typeof Table<User>>;

export const Padrao: Story = {
  args: { columns, data, rowKey: (row: User) => row.id },
};

export const Vazia: Story = {
  args: { columns, data: [], rowKey: (row: User) => row.id },
};
