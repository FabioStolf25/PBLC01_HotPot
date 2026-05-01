import type { FastifyInstance } from "fastify";
import { eventController } from "../controllers/EventController";
import {
  deleteEventByIdSchema,
  getEventByIdSchema,
  getEventsSchema,
  postEventSchema,
  putEventByIdSchema,
} from "../schemas/event.schema";

async function eventRoutes(fastify: FastifyInstance) {
  fastify.get("/events", getEventsSchema, eventController.get);
  fastify.get("/events/:id", getEventByIdSchema, eventController.getParamId);
  fastify.post("/events", postEventSchema, eventController.post);
  fastify.put("/events/:id", putEventByIdSchema, eventController.putParamId);
  fastify.delete(
    "/events/:id",
    deleteEventByIdSchema,
    eventController.deleteParamId,
  );
}

export default eventRoutes;
