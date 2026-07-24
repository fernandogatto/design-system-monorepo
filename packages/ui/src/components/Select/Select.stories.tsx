import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Select } from "./Select";

const meta: Meta<typeof Select> = {
  title: "Componentes/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Seletor de opção única com lista suspensa customizada." } },
  },
};
export default meta;

type Story = StoryObj<typeof Select>;

const options = [
  { value: "br", label: "Brasil" },
  { value: "pt", label: "Portugal" },
  { value: "us", label: "Estados Unidos", disabled: true },
];

export const Padrao: Story = {
  render: () => {
    function Demo() {
      const [value, setValue] = useState<string>();
      return <Select label="País" options={options} value={value} onChange={setValue} />;
    }
    return <Demo />;
  },
};

export const Desabilitado: Story = {
  args: { label: "País", options, disabled: true },
};
