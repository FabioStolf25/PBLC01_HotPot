import type { FastifyRequest, FastifyReply } from 'fastify';
import { JoinRequestRepository } from '../repositories/JoinRequestRepository.js';
import type { Prisma } from '../../generated/prisma/client.js';

export class JoinRequestController {
    private joinRequestRepository = new JoinRequestRepository();

    // POST /eventos
    post = async (
            request: FastifyRequest<{ 
            Body: Prisma.JoinRequestCreateInput }>,
            reply: FastifyReply) => {
        const joinRequest = request.body;
        const json = await this.joinRequestRepository.create(joinRequest);
        reply.status(201).send(json);
    };

    // GET /poderes
    get = async (
            _request: FastifyRequest,
            reply: FastifyReply) => {
        const json = await this.joinRequestRepository.findAll();
        reply.status(200).send(json);
    };

    // GET /poderes/{id}
    getParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const json = await this.joinRequestRepository.findById(id);
        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Join request not found' });
        }
    };

    // PUT /poderes/{id}
    putParamId = async (
            request: FastifyRequest<{
            Params: { id: string },
            Body: Prisma.JoinRequestUpdateInput}>,
            reply: FastifyReply) => {
        const { id } = request.params;

        try {
            const json = await this.joinRequestRepository.update(id, request.body);
            reply.status(200).send(json);
        } catch (error) {
            reply.status(404).send({ message: 'Join request not found' });
        }
    };

    // DELETE /poderes/{id}
    deleteParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const json = await this.joinRequestRepository.delete(id);

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Join request not found' });
        }
    };
}

// Exporta a instância do controller
export const joinRequestController = new JoinRequestController();