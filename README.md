# Design System

Biblioteca de componentes React organizada como **monorepo**, com tokens de design, ícones, componentes de UI documentados no Storybook, testes automatizados e versionamento independente por pacote.

---

## O desafio

Construir um Design System reutilizável entre produtos, cobrindo desde a camada mais baixa (tokens visuais) até componentes de interface prontos para produção, com:

- **Consistência visual** — cores, espaçamento, tipografia e demais decisões de estilo centralizadas em um único pacote de tokens, para que qualquer componente (ou produto consumidor) beba da mesma fonte.
- **Documentação viva** — cada componente documentado no Storybook, com exemplos interativos e a API de props gerada automaticamente.
- **Qualidade garantida por testes** — comportamento de cada componente (interação, acessibilidade básica, estados) coberto por testes automatizados, não apenas por inspeção visual.
- **Publicação e versionamento independente** — cada pacote (`tokens`, `icons`, `ui`) versionado e publicado separadamente, com changelog automático, para que consumidores possam atualizar peça por peça sem quebrar o resto.

A estrutura de monorepo (workspaces do pnpm) foi escolhida para permitir que os pacotes se referenciem entre si localmente durante o desenvolvimento (`workspace:*`), sem a necessidade de publicar a cada alteração para testar integração.

---

## Estrutura do projeto

```
design-system/
├── packages/
│   ├── tokens/    → @ds/tokens  — variáveis de design (cores, espaçamento, tipografia, raios, sombras)
│   ├── icons/     → @ds/icons   — biblioteca de ícones SVG em React
│   └── ui/        → @ds/ui      — componentes de interface
└── apps/
    └── docs/      → Storybook — documentação viva de todos os componentes
```

Cada pacote em `packages/` é publicável de forma independente no npm (ou em um registry privado) e possui seu próprio `package.json`, testes e build.

---

## Pacotes

### `@ds/tokens`

Fonte única de verdade para as decisões visuais do Design System: paleta de cores (primitivas e semânticas), escala de espaçamento, raios de borda, sombras e tipografia. Exporta tanto os valores em JS/TS (para uso em lógica) quanto uma função `toCssVariables()` que gera um bloco `:root { --ds-* }` consumido pelo CSS de cada componente.

### `@ds/icons`

Conjunto de ícones SVG como componentes React (`ChevronDownIcon`, `XIcon`, `CheckIcon`, `UploadIcon`, `CalendarIcon`, `AlertCircleIcon`, `SearchIcon`, `TrashIcon`, `FileIcon`, `ChevronLeftIcon`, `ChevronRightIcon`), com tamanho e cor customizáveis via props.

### `@ds/ui`

Os componentes de interface do Design System, detalhados abaixo.

### `apps/docs`

Aplicação Storybook que consome `@ds/ui`, `@ds/tokens` e `@ds/icons` e renderiza a documentação interativa de cada componente (variações, controles ao vivo e a aba **Docs** com a API de props).

---

## Componentes desenvolvidos

| Componente   | Descrição                | Principais recursos                                                                                                                                   |
| ------------ | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Button**   | Botão de ação            | Variantes `primary` / `secondary` / `ghost` / `danger`, tamanhos `sm` / `md` / `lg`, estado de `loading` com spinner, ícone à esquerda, largura total |
| **Input**    | Campo de texto           | Label associado via `htmlFor`/`id`, ícone à esquerda, texto de ajuda, estado de erro com `aria-invalid`, 3 tamanhos                                   |
| **Modal**    | Diálogo modal            | Renderizado via portal, fecha por overlay, botão ou tecla `ESC`, cabeçalho/corpo/rodapé configuráveis, foco automático ao abrir                       |
| **Select**   | Seletor de opção única   | Lista suspensa customizada, suporte a opções desabilitadas, navegável e acessível via `role="listbox"`/`role="option"`                                |
| **Toast**    | Notificações temporárias | Provider + hook (`ToastProvider` / `useToast`), variantes `info` / `success` / `error`, auto-dismiss configurável, dispensável manualmente            |
| **Table**    | Tabela de dados          | Genérica via TypeScript (`TableColumn<T>`), colunas ordenáveis, mensagem de estado vazio, renderização customizada por célula                         |
| **Calendar** | Calendário mensal        | Navegação entre meses, seleção de data, destaque para o dia atual e o dia selecionado                                                                 |
| **Upload**   | Upload de arquivos       | Arraste-e-solte ou seleção manual, múltiplos arquivos, validação de tamanho máximo, listagem com remoção individual                                   |

Todos os componentes:

- são escritos em **TypeScript** com props totalmente tipadas e documentadas via JSDoc (a documentação de props no Storybook é gerada a partir daí);
- consomem os tokens de `@ds/tokens` através de variáveis CSS (`--ds-color-*`, `--ds-space-*`, etc.), garantindo consistência visual e permitindo customização de tema;
- possuem uma suíte de testes própria em `__tests__/`, cobrindo renderização, interação do usuário e estados (erro, desabilitado, carregando, etc.).

---

## Como rodar

```bash
pnpm install          # instala as dependências do monorepo
pnpm run build         # builda tokens → icons → ui, nessa ordem
pnpm run test          # roda a suíte de testes de todos os pacotes
pnpm run storybook     # sobe o Storybook em modo dev (http://localhost:6006)
pnpm run build-storybook
```

## Versionamento e publicação

Usamos [Changesets](https://github.com/changesets/changesets) para versionar cada pacote de forma independente:

```bash
pnpm run changeset         # descreve a mudança e escolhe o tipo de bump (patch/minor/major)
pnpm run version-packages  # aplica os changesets: bump de versão + CHANGELOG.md por pacote
pnpm run release           # builda e publica os pacotes alterados no registry
```
