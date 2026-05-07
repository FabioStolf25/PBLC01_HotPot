import type { FastifyInstance } from "fastify";
import {
  deleteRealTimeLocationByIdSchema,
  getRealTimeLocationByIdSchema,
  getRealTimeLocationsSchema,
  postRealTimeLocationSchema,
  putRealTimeLocationByIdSchema,
} from "../schemas/realtimelocation.schema";
import { realTimeLocationController } from "../controllers/RealTimeLocationController";

async function realTimeLocationRoutes(fastify: FastifyInstance) {
  fastify.get(
    "/real-time-locations",
    getRealTimeLocationsSchema,
    realTimeLocationController.get,
  );
  fastify.get(
    "/real-time-locations/:id",
    getRealTimeLocationByIdSchema,
    realTimeLocationController.getParamId,
  );
  fastify.post(
    "/real-time-locations",
    postRealTimeLocationSchema,
    realTimeLocationController.post,
  );
  fastify.put(
    "/real-time-locations/:id",
    putRealTimeLocationByIdSchema,
    realTimeLocationController.putParamId,
  );
  fastify.delete(
    "/real-time-locations/:id",
    deleteRealTimeLocationByIdSchema,
    realTimeLocationController.deleteParamId,
  );
}

export default realTimeLocationRoutes;
