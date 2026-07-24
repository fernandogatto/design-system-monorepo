import type { Meta, StoryObj } from "@storybook/react";
import { Upload } from "./Upload";

const meta: Meta<typeof Upload> = {
  title: "Componentes/Upload",
  component: Upload,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Área de upload por arraste ou seleção, com listagem e remoção de arquivos." } },
  },
};
export default meta;

type Story = StoryObj<typeof Upload>;

export const Padrao: Story = {
  args: { label: "Arraste arquivos aqui ou clique para selecionar" },
};

export const LimiteDeTamanho: Story = {
  args: { maxSizeBytes: 2 * 1024 * 1024, label: "Máximo de 2MB por arquivo" },
};

export const ArquivoUnico: Story = {
  args: { multiple: false, label: "Envie apenas um arquivo" },
};
