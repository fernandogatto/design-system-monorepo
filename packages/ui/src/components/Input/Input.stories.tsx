import type { Meta, StoryObj } from "@storybook/react";
import { SearchIcon } from "@ds/icons";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Componentes/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "Campo de texto com label, ícone opcional, texto de ajuda e estado de erro.",
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Padrao: Story = {
  args: { label: "Nome completo", placeholder: "Digite seu nome" },
};

export const ComIcone: Story = {
  args: { label: "Buscar", placeholder: "Buscar produtos...", leadingIcon: <SearchIcon size={16} /> },
};

export const ComErro: Story = {
  args: { label: "E-mail", value: "email-invalido", errorMessage: "Informe um e-mail válido" },
};

export const ComAjuda: Story = {
  args: { label: "CPF", placeholder: "000.000.000-00", helperText: "Somente números" },
};

export const Desabilitado: Story = {
  args: { label: "Código", value: "AX-2024", disabled: true },
};
