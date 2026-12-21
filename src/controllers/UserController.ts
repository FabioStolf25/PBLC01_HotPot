import type { FastifyRequest, FastifyReply } from "fastify";
import argon2 from "argon2";
import crypto from "node:crypto";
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
    const { password, biometryToken, type, items, ...rest } = request.body;

    const hashedPassword = await argon2.hash(password);

    const data: Prisma.UserCreateInput = {
      ...rest,
      password: hashedPassword,
      biometryToken: biometryToken ?? crypto.randomUUID(),
      type: type ?? "PROFILE",
      items: items ?? [],
    };

    try {
      const { password: _password, ...json } =
        await this.userRepository.create(data);
      reply.status(201).send(json);
    } catch (error) {
      reply.status(409).send({ message: "Email, CPF ou CNPJ já cadastrado." });
    }
  };

  // GET /usuarios
  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const users = await this.userRepository.findAll();
    reply.status(200).send(
      users.map(({ password: _password, ...user }) => user),
    );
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
      const { password: _password, ...user } = json;
      reply.status(200).send(user);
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
    const { password, ...rest } = request.body;

    const data: Prisma.UserUpdateInput = password
      ? { ...rest, password: await argon2.hash(password as string) }
      : rest;

    try {
      const json = await this.userRepository.update(id, data);
      const { password: _password, ...user } = json;
      reply.status(200).send(user);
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
      const { password: _password, ...user } = json;
      reply.status(200).send(user);
    } else {
      reply.status(404).send({ message: "User not found" });
    }
  };
}

// Exporta a instância do controller
export const userController = new UserController();
