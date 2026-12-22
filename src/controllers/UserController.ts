import type { FastifyRequest, FastifyReply } from "fastify";
import argon2 from "argon2";
import crypto from "node:crypto";
import { UserRepository } from "../repositories/UserRepository.js";
import type { Prisma, User } from "../../generated/prisma/client.js";
import { currentUserId } from "../utils/currentUser.js";

// Senha e biometria nunca saem da API; o CPF só aparece para o próprio usuário
const toOwner = ({ password: _p, biometryToken: _b, ...user }: User) => user;
const toOthers = ({ cpf: _c, ...user }: ReturnType<typeof toOwner>) => user;
const visibleTo = (viewerId: string, user: User) =>
  user.id === viewerId ? toOwner(user) : toOthers(toOwner(user));

const FORBIDDEN = { message: "Você só pode alterar a sua própria conta." };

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
      const user = await this.userRepository.create(data);
      reply.status(201).send(toOwner(user));
    } catch (error) {
      reply.status(409).send({ message: "Email, CPF ou CNPJ já cadastrado." });
    }
  };

  // GET /usuarios
  get = async (request: FastifyRequest, reply: FastifyReply) => {
    const users = await this.userRepository.findAll();
    const viewerId = currentUserId(request);
    reply.status(200).send(users.map((user) => visibleTo(viewerId, user)));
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
      reply.status(200).send(visibleTo(currentUserId(request), json));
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
    if (id !== currentUserId(request)) {
      return reply.status(403).send(FORBIDDEN);
    }
    const { password, ...rest } = request.body;

    const data: Prisma.UserUpdateInput = password
      ? { ...rest, password: await argon2.hash(password as string) }
      : rest;

    try {
      const json = await this.userRepository.update(id, data);
      reply.status(200).send(toOwner(json));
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
    if (id !== currentUserId(request)) {
      return reply.status(403).send(FORBIDDEN);
    }
    const json = await this.userRepository.delete(id);

    if (json) {
      reply.status(200).send(toOwner(json));
    } else {
      reply.status(404).send({ message: "User not found" });
    }
  };
}

// Exporta a instância do controller
export const userController = new UserController();
