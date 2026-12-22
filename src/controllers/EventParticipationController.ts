import type { FastifyRequest, FastifyReply } from "fastify";
import { EventParticipationRepository } from "../repositories/EventParticipationRepository.js";

type EventRequest = FastifyRequest<{ Params: { id: string } }>;

// O usuário vem do token validado no authMiddleware, nunca do corpo da requisição
const userIdOf = (request: unknown): string =>
  (request as { user: { id: string } }).user.id;

const NOT_FOUND = { message: "Evento não encontrado." };

export class EventParticipationController {
  private repository = new EventParticipationRepository();

  // GET /event/events/{id}/details
  getDetails = async (request: EventRequest, reply: FastifyReply) => {
    const event = await this.repository.findDetails(
      request.params.id,
      userIdOf(request),
    );
    if (!event) return reply.status(404).send(NOT_FOUND);
    return reply.status(200).send(event);
  };

  // POST /event/events/{id}/registration
  postRegistration = async (request: EventRequest, reply: FastifyReply) => {
    const { id } = request.params;
    const userId = userIdOf(request);
    const result = await this.repository.join(id, userId);
    if (!result.ok) {
      return reply.status(result.code).send({ message: result.message });
    }
    return reply
      .status(201)
      .send(await this.repository.findDetails(id, userId));
  };

  // DELETE /event/events/{id}/registration
  deleteRegistration = async (request: EventRequest, reply: FastifyReply) => {
    const { id } = request.params;
    const userId = userIdOf(request);
    if (!(await this.repository.leave(id, userId))) {
      return reply.status(404).send({ message: "Inscrição não encontrada." });
    }
    return reply
      .status(200)
      .send(await this.repository.findDetails(id, userId));
  };

  // GET /event/events/{id}/requests
  getRequests = async (request: EventRequest, reply: FastifyReply) => {
    const { id } = request.params;
    const event = await this.repository.findOrganizerId(id);
    if (!event) return reply.status(404).send(NOT_FOUND);
    if (event.organizerId !== userIdOf(request)) {
      return reply
        .status(403)
        .send({ message: "Só o organizador pode ver os pedidos." });
    }
    return reply.status(200).send(await this.repository.findPending(id));
  };

  // GET /event/events/{id}/comments
  getComments = async (request: EventRequest, reply: FastifyReply) => {
    const { id } = request.params;
    if (!(await this.repository.eventExists(id))) {
      return reply.status(404).send(NOT_FOUND);
    }
    return reply.status(200).send(await this.repository.findComments(id));
  };

  // POST /event/events/{id}/comments
  postComment = async (
    request: FastifyRequest<{
      Params: { id: string };
      Body: { content: string };
    }>,
    reply: FastifyReply,
  ) => {
    const { id } = request.params;
    if (!(await this.repository.eventExists(id))) {
      return reply.status(404).send(NOT_FOUND);
    }
    const comment = await this.repository.createComment(
      id,
      userIdOf(request),
      request.body.content.trim(),
    );
    return reply.status(201).send(comment);
  };
}

export const eventParticipationController = new EventParticipationController();
