import type { FastifyInstance } from "fastify";
import { userController } from "../controllers/UserController";

async function userRoutes(fastify: FastifyInstance) {
    fastify.get('/users', userController.get);
    fastify.get('/users/:id', userController.getParamId);
    fastify.post('/users', userController.post);
    fastify.put('/users/:id', userController.putParamId);
    fastify.delete('/users/:id', userController.deleteParamId);
}

export default userRoutes;