# PBLC01_HotPot
Projeto desenvolvido para disciplina Desenvolvimento de Projeto de Software.  A ideia é criar um site que integra pessoas com hobbies semelhantes em pequenos encontros.


## Estrutura

- `/` (raiz): back-end, em Fastify, Prisma e PostgreSQL.
- `front_hot_pot/`: front-end, em React, TypeScript e Vite.

## Como executar

O back-end precisa de um arquivo `.env` na raiz com `DATABASE_URL` e `JWT_SECRET`. Esse arquivo não é versionado.

1. Back-end: na raiz, execute `init.bat`. Ele sobe o banco no Docker, prepara o Prisma e inicia o servidor em `http://localhost:3000`.
2. Front-end: em outro terminal, execute:

   ```
   cd front_hot_pot
   npm install
   npm run dev
   ```

   O site abre em `http://localhost:5173`.
