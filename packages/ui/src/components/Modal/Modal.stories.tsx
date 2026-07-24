import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Modal } from "./Modal";
import { Button } from "../Button/Button";

const meta: Meta<typeof Modal> = {
  title: "Componentes/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: "Diálogo modal com overlay, fechamento por ESC, overlay ou botão." },
    },
  },
};
export default meta;

type Story = StoryObj<typeof Modal>;

export const Padrao: Story = {
  render: () => {
    function Demo() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button onClick={() => setOpen(true)}>Abrir modal</Button>
          <Modal
            open={open}
            onClose={() => setOpen(false)}
            title="Confirmar exclusão"
            footer={
              <>
                <Button variant="secondary" onClick={() => setOpen(false)}>Cancelar</Button>
                <Button variant="danger" onClick={() => setOpen(false)}>Excluir</Button>
              </>
            }
          >
            Essa ação não pode ser desfeita. Tem certeza que deseja continuar?
          </Modal>
        </>
      );
    }
    return <Demo />;
  },
};
