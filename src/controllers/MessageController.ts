import type { FastifyRequest, FastifyReply } from "fastify";
import { currentUserId } from "../utils/currentUser.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { MessageRepository } from "../repositories/MessageRepository.js";

export class MessageController {
  private MessageRepository = new MessageRepository();

  // POST /eventos
  post = async (
    request: FastifyRequest<{
      Body: Prisma.MessageUncheckedCreateInput;
    }>,
    reply: FastifyReply,
  ) => {
    const message = request.body;
    const json = await this.MessageRepository.create({
      ...message,
      senderId: currentUserId(request),
    });
    reply.status(201).send(json);
  };

  // GET /poderes
  get = async (request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.MessageRepository.findAllByUser(currentUserId(request));
    reply.status(200).send(json);
  };

  // GET /poderes/{id}
  getParamId = async (
    request: FastifyRequest<{
      Params: { id: string };
    }>,
    reply: FastifyReply,
  ) => {
    const { id } = request.params;
    const userId = currentUserId(request);
    const json = await this.MessageRepository.findById(id);
    if (json && [json.senderId, json.receiverId].includes(userId)) {
      reply.status(200).send(json);
    } else {
      reply.status(404).send({ message: "Message not found" });
    }
  };

  // PUT /poderes/{id}
  putParamId = async (
    request: FastifyRequest<{
      Params: { id: string };
      Body: Prisma.MessageUpdateInput;
    }>,
    reply: FastifyReply,
  ) => {
    const { id } = request.params;
    const userId = currentUserId(request);
    const current = await this.MessageRepository.findById(id);
    if (!current || ![current.senderId, current.receiverId].includes(userId)) {
      return reply.status(404).send({ message: "Message not found" });
    }
    if (current.senderId !== userId) {
      return reply.status(403).send({ message: "Somente o remetente pode alterar esta mensagem." });
    }

    try {
      const json = await this.MessageRepository.update(id, request.body);
      reply.status(200).send(json);
    } catch (error) {
      reply.status(404).send({ message: "Message not found" });
    }
  };

  // DELETE /poderes/{id}
  deleteParamId = async (
    request: FastifyRequest<{
      Params: { id: string };
    }>,
    reply: FastifyReply,
  ) => {
    const { id } = request.params;
    const userId = currentUserId(request);
    const current = await this.MessageRepository.findById(id);
    if (!current || ![current.senderId, current.receiverId].includes(userId)) {
      return reply.status(404).send({ message: "Message not found" });
    }
    if (current.senderId !== userId) {
      return reply.status(403).send({ message: "Somente o remetente pode alterar esta mensagem." });
    }
    const json = await this.MessageRepository.delete(id);

    if (json) {
      reply.status(200).send(json);
    } else {
      reply.status(404).send({ message: "Message not found" });
    }
  };
}

// Exporta a instância do controller
export const messageController = new MessageController();
