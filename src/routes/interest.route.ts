import type { FastifyInstance } from "fastify";
import { interestController } from "../controllers/InterestController";
import {
  deleteInterestByIdSchema,
  getInterestByIdSchema,
  getInterestsSchema,
  postInterestSchema,
  putInterestByIdSchema,
} from "../schemas/interest.schema";

async function interestRoutes(fastify: FastifyInstance) {
  fastify.get("/interests", getInterestsSchema, interestController.get);
  fastify.get(
    "/interests/:id",
    getInterestByIdSchema,
    interestController.getParamId,
  );
  fastify.post("/interests", postInterestSchema, interestController.post);
  fastify.put(
    "/interests/:id",
    putInterestByIdSchema,
    interestController.putParamId,
  );
  fastify.delete(
    "/interests/:id",
    deleteInterestByIdSchema,
    interestController.deleteParamId,
  );
}

export default interestRoutes;
