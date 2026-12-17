# Help Desk - Sistema de Chamados

Um mini help desk para abrir e acompanhar chamados de suporte, organizado em colunas por status.

## Telas

### Computador

![Tela principal com as três colunas de chamados](docs/painel.png)

### Celular

<img src="docs/mobile.png" alt="Versão para celular, com rolagem lateral entre as colunas" width="300">

## Funcionalidades

- Abrir um chamado com título, descrição e prioridade, com aviso de campo vazio
- Visualizar os chamados em três colunas: A iniciar, Em andamento e Concluído
- Contador de chamados em cada coluna
- Ordenação por prioridade (Alta, Média e Baixa)
- Ver os detalhes de um chamado em um modal
- Mudar o status do chamado
- Remover um chamado, com confirmação
- Dados salvos no navegador (localStorage)
- Layout responsivo, com rolagem lateral entre as colunas no celular

## Tecnologias

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/) (ícones)
- JavaScript

## Como rodar

É preciso ter o [Node.js](https://nodejs.org/) instalado (versão 22 ou mais recente).

```bash
git clone https://github.com/luizdev10/sistema-chamados.git
cd sistema-chamados
npm install
npm run dev
```

Depois, abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## O que pratiquei neste projeto

- Componentes, props e *lifting state up*
- Estado derivado com `filter`, `find` e `sort`
- Atualizar listas sem alterar o array original
- Formulários com inputs controlados
- `useEffect` junto com localStorage
- Git com uma branch para cada funcionalidade

## Próximos passos

- Filtro por prioridade
- Back-end com Node.js e banco de dados
