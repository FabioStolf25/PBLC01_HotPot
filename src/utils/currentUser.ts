import type { FastifyRequest } from "fastify";

// O id vem do token validado no authMiddleware, nunca do corpo da requisição
export const currentUserId = (request: unknown): string =>
  (request as FastifyRequest & { user: { id: string } }).user.id;
