import type { FastifyInstance } from "fastify";
import { EventTicketController } from "../controllers/EventTicketController";
import {
  deleteEventTicketByIdSchema,
  getEventTicketByIdSchema,
  getEventTicketsSchema,
  postEventTicketSchema,
  putEventTicketByIdSchema,
} from "../schemas/eventticket.schema";

const eventTicketController = new EventTicketController();

async function eventTicketRoutes(fastify: FastifyInstance) {
  fastify.get(
    "/event-tickets",
    getEventTicketsSchema,
    eventTicketController.get,
  );
  fastify.get(
    "/event-tickets/:id",
    getEventTicketByIdSchema,
    eventTicketController.getParamId,
  );
  fastify.post(
    "/event-tickets",
    postEventTicketSchema,
    eventTicketController.post,
  );
  fastify.put(
    "/event-tickets/:id",
    putEventTicketByIdSchema,
    eventTicketController.putParamId,
  );
  fastify.delete(
    "/event-tickets/:id",
    deleteEventTicketByIdSchema,
    eventTicketController.deleteParamId,
  );
}

export default eventTicketRoutes;
