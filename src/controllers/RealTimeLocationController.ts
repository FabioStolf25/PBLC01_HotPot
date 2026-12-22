import type { FastifyRequest, FastifyReply } from 'fastify';
import { currentUserId } from '../utils/currentUser.js';
import type { Prisma } from '../../generated/prisma/client.js';
import { RealTimeLocationRepository } from '../repositories/RealTimeLocationRepository.js';

export class RealTimeLocationController {
    private realTimeLocationRepository = new RealTimeLocationRepository();

    // POST /eventos
    post = async (
            request: FastifyRequest<{ 
            Body: Prisma.RealTimeLocationUncheckedCreateInput }>,
            reply: FastifyReply) => {
        const realTimeLocation = request.body;
        const json = await this.realTimeLocationRepository.create({
            ...realTimeLocation,
            userId: currentUserId(request),
        });
        reply.status(201).send(json);
    };

    // GET /poderes
    get = async (
            request: FastifyRequest,
            reply: FastifyReply) => {
        const json = await this.realTimeLocationRepository.findAllByUser(currentUserId(request));
        reply.status(200).send(json);
    };

    // GET /poderes/{id}
    getParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const json = await this.realTimeLocationRepository.findById(id);
        if (json && json.userId === currentUserId(request)) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'RealTimeLocation not found' });
        }
    };

    // PUT /poderes/{id}
    putParamId = async (
            request: FastifyRequest<{
            Params: { id: string },
            Body: Prisma.RealTimeLocationUpdateInput}>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const current = await this.realTimeLocationRepository.findById(id);
        if (!current || current.userId !== currentUserId(request)) {
            return reply.status(404).send({ message: 'RealTimeLocation not found' });
        }

        try {
            const json = await this.realTimeLocationRepository.update(id, request.body);
            reply.status(200).send(json);
        } catch (error) {
            reply.status(404).send({ message: 'RealTimeLocation not found' });
        }
    };

    // DELETE /poderes/{id}
    deleteParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const current = await this.realTimeLocationRepository.findById(id);
        if (!current || current.userId !== currentUserId(request)) {
            return reply.status(404).send({ message: 'RealTimeLocation not found' });
        }
        const json = await this.realTimeLocationRepository.delete(id);

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'RealTimeLocation not found' });
        }
    };
}

// Exporta a instância do controller
export const realTimeLocationController = new RealTimeLocationController();