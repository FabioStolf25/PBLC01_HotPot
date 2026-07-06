import type { FastifyRequest, FastifyReply } from "fastify";
import jwt from "jsonwebtoken";
import argon2 from "argon2";
import * as authRepository from "../repositories/auth.repository.js";
export const loginController = async (
  request: FastifyRequest<{ Body: { email: string; password: string } }>,
  reply: FastifyReply,
): Promise<void> => {
  const { email, password } = request.body;
  if (!email || !password) {
    reply.status(400).send({ message: "Email e senha são obrigatórios." });
    return;
  }
  const user = await authRepository.findUserByEmail(email);
  if (!user) {
    reply.status(401).send({ message: "Usuário não encontrado." });
    return;
  }
  const senhaValida = await argon2.verify(user.password, password);
  if (!senhaValida) {
    reply.status(401).send({ message: "Senha inválida." });
    return;
  }
  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, type: user.type },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "1h" },
  );
  reply.status(200).send({ message: "Login realizado com sucesso!", token });
};
