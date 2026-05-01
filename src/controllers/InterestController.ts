import type { FastifyRequest, FastifyReply } from 'fastify';
import { InterestRepository } from '../repositories/InterestRepository.js';
import type { Prisma } from '../../generated/prisma/client.js';

export class InterestController {
    private InterestRepository = new InterestRepository();

    // POST /eventos
    post = async (
            request: FastifyRequest<{ 
            Body: Prisma.InterestCreateInput }>,
            reply: FastifyReply) => {
        const interest = request.body;
        const json = await this.InterestRepository.create(interest);
        reply.status(201).send(json);
    };

    // GET /poderes
    get = async (
            _request: FastifyRequest,
            reply: FastifyReply) => {
        const json = await this.InterestRepository.findAll();
        reply.status(200).send(json);
    };

    // GET /poderes/{id}
    getParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const json = await this.InterestRepository.findById(id);
        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Interest not found' });
        }
    };

    // PUT /poderes/{id}
    putParamId = async (
            request: FastifyRequest<{
            Params: { id: string },
            Body: Prisma.InterestUpdateInput}>,
            reply: FastifyReply) => {
        const { id } = request.params;

        try {
            const json = await this.InterestRepository.update(id, request.body);
            reply.status(200).send(json);
        } catch (error) {
            reply.status(404).send({ message: 'Interest not found' });
        }
    };

    // DELETE /poderes/{id}
    deleteParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const json = await this.InterestRepository.delete(id);

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Interest not found' });
        }
    };
}

// Exporta a instância do controller
export const interestController = new InterestController();