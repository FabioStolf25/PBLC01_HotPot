import type { FastifyRequest, FastifyReply } from 'fastify';
import { currentUserId } from '../utils/currentUser.js';
import { EventTicketRepository } from '../repositories/EventTicketRepository.js';
import type { Prisma } from '../../generated/prisma/client.js';

export class EventTicketController {
    private eventTicketRepository = new EventTicketRepository();

    // POST /eventos
    post = async (
            request: FastifyRequest<{ 
            Body: Prisma.EventTicketUncheckedCreateInput }>,
            reply: FastifyReply) => {
        const ticket = request.body;
        const json = await this.eventTicketRepository.create({
            ...ticket,
            userId: currentUserId(request),
        });
        reply.status(201).send(json);
    };

    // GET /poderes
    get = async (
            request: FastifyRequest,
            reply: FastifyReply) => {
        const json = await this.eventTicketRepository.findAllByUser(currentUserId(request));
        reply.status(200).send(json);
    };

    // GET /poderes/{id}
    getParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const json = await this.eventTicketRepository.findById(id);
        if (json && json.userId === currentUserId(request)) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'EventTicket not found' });
        }
    };

    // PUT /poderes/{id}
    putParamId = async (
            request: FastifyRequest<{
            Params: { id: string },
            Body: Prisma.EventTicketUpdateInput}>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const current = await this.eventTicketRepository.findById(id);
        if (!current || current.userId !== currentUserId(request)) {
            return reply.status(404).send({ message: 'EventTicket not found' });
        }

        try {
            const json = await this.eventTicketRepository.update(id, request.body);
            reply.status(200).send(json);
        } catch (error) {
            reply.status(404).send({ message: 'EventTicket not found' });
        }
    };

    // DELETE /poderes/{id}
    deleteParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const current = await this.eventTicketRepository.findById(id);
        if (!current || current.userId !== currentUserId(request)) {
            return reply.status(404).send({ message: 'EventTicket not found' });
        }
        const json = await this.eventTicketRepository.delete(id);

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'EventTicket not found' });
        }
    };
}

// Exporta a instância do controller
export const eventTicketController = new EventTicketController();