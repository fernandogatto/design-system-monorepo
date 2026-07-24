import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Calendar } from "./Calendar";

const meta: Meta<typeof Calendar> = {
  title: "Componentes/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "Calendário mensal para seleção de datas." } },
  },
};
export default meta;

type Story = StoryObj<typeof Calendar>;

export const Padrao: Story = {
  render: () => {
    function Demo() {
      const [value, setValue] = useState<Date>();
      return <Calendar value={value} onChange={setValue} />;
    }
    return <Demo />;
  },
};
