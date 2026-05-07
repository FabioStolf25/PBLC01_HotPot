import type { FastifyRequest, FastifyReply } from "fastify";
import { CommentRepository } from "../repositories/CommentRepository.js";
import type { Prisma } from "../../generated/prisma/client.js";
import { AddressController } from "./AddressController.js";

export class CommentController {
  private CommentRepository = new CommentRepository();

  // POST /eventos
  post = async (
    request: FastifyRequest<{
      Body: Prisma.CommentCreateInput;
    }>,
    reply: FastifyReply,
  ) => {
    const comment = request.body;
    const json = await this.CommentRepository.create(comment);
    reply.status(201).send(json);
  };

  // GET /poderes
  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.CommentRepository.findAll();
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
    const json = await this.CommentRepository.findById(id);
    if (json) {
      reply.status(200).send(json);
    } else {
      reply.status(404).send({ message: "Comment not found" });
    }
  };

  // PUT /poderes/{id}
  putParamId = async (
    request: FastifyRequest<{
      Params: { id: string };
      Body: Prisma.CommentUpdateInput;
    }>,
    reply: FastifyReply,
  ) => {
    const { id } = request.params;

    try {
      const json = await this.CommentRepository.update(id, request.body);
      reply.status(200).send(json);
    } catch (error) {
      reply.status(404).send({ message: "Comment not found" });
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
    const json = await this.CommentRepository.delete(id);

    if (json) {
      reply.status(200).send(json);
    } else {
      reply.status(404).send({ message: "Comment not found" });
    }
  };
}

// Exporta a instância do controller
export const commentController = new CommentController();
