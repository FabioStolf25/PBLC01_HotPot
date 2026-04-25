import type { FastifyInstance } from 'fastify';
import { homeController } from '../controllers/HomeController';


//função seta com todas rotas para raiz
async function homeRoutes(fastify: FastifyInstance) {
  // Rota GET /
  fastify.get('/', homeController.get);
}

export default homeRoutes;