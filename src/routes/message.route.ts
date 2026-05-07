import type { FastifyInstance } from "fastify";
import { MessageController } from "../controllers/MessageController";
import {
  deleteMessageByIdSchema,
  getMessageByIdSchema,
  getMessagesSchema,
  postMessageSchema,
  putMessageByIdSchema,
} from "../schemas/message.schema";

const messageController = new MessageController();

async function messageRoutes(fastify: FastifyInstance) {
  fastify.get("/messages", getMessagesSchema, messageController.get);
  fastify.get(
    "/messages/:id",
    getMessageByIdSchema,
    messageController.getParamId,
  );
  fastify.post("/messages", postMessageSchema, messageController.post);
  fastify.put(
    "/messages/:id",
    putMessageByIdSchema,
    messageController.putParamId,
  );
  fastify.delete(
    "/messages/:id",
    deleteMessageByIdSchema,
    messageController.deleteParamId,
  );
}

export default messageRoutes;
