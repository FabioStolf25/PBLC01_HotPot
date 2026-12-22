import type { FastifyRequest, FastifyReply } from 'fastify';
import { EventRepository } from '../repositories/EventRepository.js';
import type { Prisma } from '../../generated/prisma/client.js';
import { currentUserId } from '../utils/currentUser.js';

// O organizador nunca vem do corpo da requisição
const withoutOrganizer = <T extends object>(body: T) => {
    const { organizer, organizerId, ...data } =
        body as T & { organizer?: unknown; organizerId?: unknown };
    return data;
};

export class EventController {
    //use funções de seta para manter contexto do atributo
    private eventRepository = new EventRepository();

    // POST /eventos
    post = async (
            request: FastifyRequest<{ 
            Body: Prisma.EventCreateInput }>,
            reply: FastifyReply) => {
        // Quem cria o evento é o organizador
        const organizerId = currentUserId(request);
        const event = {
            ...withoutOrganizer(request.body),
            organizer: { connect: { id: organizerId } },
        } as Prisma.EventCreateInput;
        const json = await this.eventRepository.create(event);
        reply.status(201).send(json);
    };

    // GET /poderes
    get = async (
            _request: FastifyRequest,
            reply: FastifyReply) => {
        const json = await this.eventRepository.findAll();
        reply.status(200).send(json);
    };

    // GET /poderes/{id}
    getParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const json = await this.eventRepository.findById(id);
        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Event not found' });
        }
    };

    // PUT /poderes/{id}
    putParamId = async (
            request: FastifyRequest<{
            Params: { id: string },
            Body: Prisma.EventUpdateInput}>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const current = await this.eventRepository.findById(id);
        if (!current) {
            return reply.status(404).send({ message: 'Event not found' });
        }
        if (current.organizerId !== currentUserId(request)) {
            return reply.status(403).send({ message: 'Somente o organizador pode alterar este evento.' });
        }

        try {
            const data = withoutOrganizer(request.body) as Prisma.EventUpdateInput;
            const json = await this.eventRepository.update(id, data);
            reply.status(200).send(json);
        } catch (error) {
            reply.status(404).send({ message: 'Event not found' });
        }
    };

    // DELETE /poderes/{id}
    deleteParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const current = await this.eventRepository.findById(id);
        if (!current) {
            return reply.status(404).send({ message: 'Event not found' });
        }
        if (current.organizerId !== currentUserId(request)) {
            return reply.status(403).send({ message: 'Somente o organizador pode alterar este evento.' });
        }
        const json = await this.eventRepository.delete(id);

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Event not found' });
        }
    };
}

// Exporta a instância do controller
export const eventController = new EventController();