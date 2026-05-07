import type { FastifyRequest, FastifyReply } from "fastify";
import type { Prisma } from "../../generated/prisma/client.js";
import { MessageRepository } from "../repositories/MessageRepository.js";

export class MessageController {
  private MessageRepository = new MessageRepository();

  // POST /eventos
  post = async (
    request: FastifyRequest<{
      Body: Prisma.MessageCreateInput;
    }>,
    reply: FastifyReply,
  ) => {
    const message = request.body;
    const json = await this.MessageRepository.create(message);
    reply.status(201).send(json);
  };

  // GET /poderes
  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.MessageRepository.findAll();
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
    const json = await this.MessageRepository.findById(id);
    if (json) {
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
