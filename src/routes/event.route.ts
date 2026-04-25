import type { FastifyInstance } from "fastify";
import { eventController } from "../controllers/EventController";

async function eventRoutes(fastify: FastifyInstance) {
    fastify.get('/events', eventController.get);
    fastify.get('/events/:id', eventController.getParamId);
    fastify.post('/events', eventController.post);
    fastify.put('/events/:id', eventController.putParamId);
    fastify.delete('/events/:id', eventController.deleteParamId);
}

export default eventRoutes;