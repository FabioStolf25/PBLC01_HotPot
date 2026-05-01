import type { FastifyInstance } from "fastify";
import { userController } from "../controllers/UserController";
import {
  deleteUserByIdSchema,
  getUserByIdSchema,
  getUsersSchema,
  postUserSchema,
  putUserByIdSchema,
} from "../schemas/user.schema";

async function userRoutes(fastify: FastifyInstance) {
  fastify.get("/users", getUsersSchema, userController.get);
  fastify.get("/users/:id", getUserByIdSchema, userController.getParamId);
  fastify.post("/users", postUserSchema, userController.post);
  fastify.put("/users/:id", putUserByIdSchema, userController.putParamId);
  fastify.delete(
    "/users/:id",
    deleteUserByIdSchema,
    userController.deleteParamId,
  );
}

export default userRoutes;
