import type { FastifyInstance } from "fastify";
import { JoinRequestController } from "../controllers/JoinRequestController";
import {
  deleteJoinRequestByIdSchema,
  getJoinRequestByIdSchema,
  getJoinRequestsSchema,
  postJoinRequestSchema,
  putJoinRequestByIdSchema,
} from "../schemas/joinrequest.schema";

const joinRequestController = new JoinRequestController();

async function joinRequestRoutes(fastify: FastifyInstance) {
  fastify.get("/join-requests", getJoinRequestsSchema, joinRequestController.get);
  fastify.get("/join-requests/:id", getJoinRequestByIdSchema, joinRequestController.getParamId);
  fastify.post("/join-requests", postJoinRequestSchema, joinRequestController.post);
  fastify.put("/join-requests/:id", putJoinRequestByIdSchema, joinRequestController.putParamId);
  fastify.delete(
    "/join-requests/:id",
    deleteJoinRequestByIdSchema,
    joinRequestController.deleteParamId,
  );
}

export default joinRequestRoutes;
