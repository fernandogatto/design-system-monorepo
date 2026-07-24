import type { Meta, StoryObj } from "@storybook/react";
import { ToastProvider, useToast } from "./Toast";
import { Button } from "../Button/Button";

const meta: Meta = {
  title: "Componentes/Toast",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Sistema de notificações toast. Envolva a aplicação com `ToastProvider` e use o hook `useToast` para disparar notificações.",
      },
    },
  },
};
export default meta;

type Story = StoryObj;

function Demo() {
  const { showToast } = useToast();
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <Button onClick={() => showToast({ title: "Salvo com sucesso", variant: "success" })}>
        Sucesso
      </Button>
      <Button variant="secondary" onClick={() => showToast({ title: "Novo comentário", description: "Você recebeu um comentário novo", variant: "info" })}>
        Info
      </Button>
      <Button variant="danger" onClick={() => showToast({ title: "Falha ao salvar", variant: "error" })}>
        Erro
      </Button>
    </div>
  );
}

export const Padrao: Story = {
  render: () => (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  ),
};
