import type { FastifyRequest, FastifyReply } from "fastify";
import jwt from "jsonwebtoken";
import argon2 from "argon2";
import * as authRepository from "../repositories/auth.repository.js";
export const loginController = async (
  request: FastifyRequest<{ Body: { nome: string; senha: string } }>,
  reply: FastifyReply,
): Promise<void> => {
  const { nome, senha } = request.body;
  if (!nome || !senha) {
    reply.status(400).send({ message: "Nome e senha são obrigatórios." });
    return;
  }
  const user = await authRepository.findUserByName(nome);
  if (!user) {
    reply.status(401).send({ message: "Usuário não encontrado." });
    return;
  }
  const senhaValida = await argon2.verify(user.senha, senha);
  if (!senhaValida) {
    reply.status(401).send({ message: "Senha inválida." });
    return;
  }
  const token = jwt.sign(
    { nome: user.nome, tipo: user.tipo },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "1h" },
  );
  reply.status(200).send({ message: "Login realizado com sucesso!", token });
};
