import type { FastifyRequest, FastifyReply } from "fastify";
import { UserRepository } from "../repositories/UserRepository.js";
import type { Prisma } from "../../generated/prisma/client.js";

export class UserController {
  //use funções de seta para manter contexto do atributo
  private userRepository = new UserRepository();

  // POST /usuarios
  post = async (
    request: FastifyRequest<{
      Body: Prisma.UserCreateInput;
    }>,
    reply: FastifyReply,
  ) => {
    const user = request.body;
    const json = await this.userRepository.create(user);
    reply.status(201).send(json);
  };

  // GET /usuarios
  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.userRepository.findAll();
    reply.status(200).send(json);
  };

  // GET /usuarios/{id}
  getParamId = async (
    request: FastifyRequest<{
      Params: { id: string };
    }>,
    reply: FastifyReply,
  ) => {
    const { id } = request.params;
    const json = await this.userRepository.findById(id);
    if (json) {
      reply.status(200).send(json);
    } else {
      reply.status(404).send({ message: "User not found" });
    }
  };

  // PUT /usuarios/{id}
  putParamId = async (
    request: FastifyRequest<{
      Params: { id: string };
      Body: Prisma.UserUpdateInput;
    }>,
    reply: FastifyReply,
  ) => {
    const { id } = request.params;
    const data = request.body;

    try {
      const json = await this.userRepository.update(id, data);
      reply.status(200).send(json);
    } catch (error) {
      reply.status(404).send({ message: "User not found" });
    }
  };

  // DELETE /usuarios/{id}
  deleteParamId = async (
    request: FastifyRequest<{
      Params: { id: string };
    }>,
    reply: FastifyReply,
  ) => {
    const { id } = request.params;
    const json = await this.userRepository.delete(id);

    if (json) {
      reply.status(200).send(json);
    } else {
      reply.status(404).send({ message: "User not found" });
    }
  };
}

// Exporta a instância do controller
export const userController = new UserController();
