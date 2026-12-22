import type { FastifyInstance } from "fastify";
import { eventController } from "../controllers/EventController";
import {
  deleteEventByIdSchema,
  getEventByIdSchema,
  getEventsSchema,
  postEventSchema,
  putEventByIdSchema,
} from "../schemas/event.schema";
import { eventParticipationController } from "../controllers/EventParticipationController";
import {
  deleteRegistrationSchema,
  getEventCommentsSchema,
  getEventDetailsSchema,
  getEventRequestsSchema,
  postEventCommentSchema,
  postRegistrationSchema,
} from "../schemas/eventparticipation.schema";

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

  fastify.get(
    "/events/:id/details",
    getEventDetailsSchema,
    eventParticipationController.getDetails,
  );
  fastify.post(
    "/events/:id/registration",
    postRegistrationSchema,
    eventParticipationController.postRegistration,
  );
  fastify.delete(
    "/events/:id/registration",
    deleteRegistrationSchema,
    eventParticipationController.deleteRegistration,
  );
  fastify.get(
    "/events/:id/requests",
    getEventRequestsSchema,
    eventParticipationController.getRequests,
  );
  fastify.get(
    "/events/:id/comments",
    getEventCommentsSchema,
    eventParticipationController.getComments,
  );
  fastify.post(
    "/events/:id/comments",
    postEventCommentSchema,
    eventParticipationController.postComment,
  );
}

export default eventRoutes;
