# PBLC01_HotPot

O HotPot é um site que aproxima pessoas com hobbies semelhantes por meio de pequenos encontros. Foi desenvolvido para a disciplina Desenvolvimento de Projeto de Software.

Pelo site, o usuário cria uma conta, informa seus interesses e acessa os eventos e os comentários sobre eles. A API também modela solicitações de participação, ingressos, mensagens e notificações.

## Estrutura e tecnologias

| Pasta | Conteúdo | Tecnologias |
| --- | --- | --- |
| `/` (raiz) | Back-end (API REST) | Node.js, TypeScript, Fastify, Prisma, PostgreSQL |
| `front_hot_pot/` | Front-end | React, TypeScript, Vite, Material UI |

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 22.12 ou superior
- [Docker Desktop](https://www.docker.com/products/docker-desktop/), usado para o banco de dados

### 1. Configurar o ambiente

Crie um arquivo `.env` na raiz do projeto. Ele não é versionado.

```env
DATABASE_URL="postgresql://hot_pot:hot_pot@localhost:5432/hot_pot?schema=public"
JWT_SECRET="troque-por-um-valor-secreto"
```

O usuário, a senha e o nome do banco são os definidos em `docker-compose.yaml`.

### 2. Iniciar o back-end

Com o Docker Desktop já aberto, execute na raiz do projeto:

- **Windows:** `init.bat`
- **Linux ou macOS:**

  ```bash
  npm install
  docker compose up -d
  npx prisma generate
  npx prisma migrate dev
  npx prisma db seed
  npm run dev
  ```

Isso instala as dependências, sobe o banco, cria as tabelas, insere dados de exemplo e inicia a API em `http://localhost:3000`. A documentação das rotas (Swagger) fica em `http://localhost:3000/docs`.

Nas próximas vezes, basta `docker compose up -d` e `npm run dev`. Executar o `init.bat` ou o seed de novo duplica os interesses de exemplo.

### 3. Iniciar o front-end

Em outro terminal:

```bash
cd front_hot_pot
npm install
npm run dev
```

O site abre em `http://localhost:5173`. Mantenha essa porta, pois é a única do front-end que a API aceita.

### 4. Entrar no site

Crie uma conta em `http://localhost:5173/cadastro` ou use um usuário de exemplo:

- **E-mail:** `ana.silva@hotpot.com`
- **Senha:** `123456`

## Uso de inteligência artificial

A inteligência artificial foi usada neste projeto para:

- unir os projetos de back-end e front-end, antes separados, no mesmo repositório;
- criar a página inicial, com header, footer e carrossel de fotos, e a página do evento, com inscrição, aprovação de pedidos em eventos privados e comentários;
- criar a proteção de dados da API, descrita abaixo;
- auxiliar na escrita deste README.

### Dados protegidos

| Dados | Proteção |
| --- | --- |
| Biometria (`biometryToken`) | Nunca é devolvida nas respostas da API |
| CPF | Visível somente para o próprio usuário |
| Conta | Alterada ou excluída somente pelo próprio usuário |
| Mensagens | Vistas somente por remetente e destinatário; alteradas ou excluídas somente pelo remetente |
| Ingressos, notificações e localização | Vistos, alterados ou excluídos somente pelo próprio usuário |
| Pedidos de inscrição | Vistos somente por quem pediu e pelo organizador do evento, que é o único que pode aprová-los ou recusá-los |
| Comentários | Alterados ou excluídos somente pelo autor |
| Eventos e seus endereços | Alterados ou excluídos somente pelo organizador |
