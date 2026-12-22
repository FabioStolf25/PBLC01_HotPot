import type { FastifyRequest, FastifyReply } from 'fastify';
import { AddressRepository } from '../repositories/AddressRepository.js';
import { EventRepository } from '../repositories/EventRepository.js';
import type { Prisma } from '../../generated/prisma/client.js';
import { currentUserId } from '../utils/currentUser.js';

const FORBIDDEN = { message: 'Somente o organizador do evento pode alterar o endereço.' };

export class AddressController {
    private AddressRepository = new AddressRepository();
    private eventRepository = new EventRepository();

    private isOrganizer = async (request: unknown, eventId: string) => {
        const event = await this.eventRepository.findById(eventId);
        return event !== null && event.organizerId === currentUserId(request);
    };

    // POST /eventos
    post = async (
            request: FastifyRequest<{ 
            Body: Prisma.AddressUncheckedCreateInput }>,
            reply: FastifyReply) => {
        const address = request.body;
        if (!(await this.isOrganizer(request, address.eventId))) {
            return reply.status(403).send(FORBIDDEN);
        }
        const json = await this.AddressRepository.create(address);
        reply.status(201).send(json);
    };

    // GET /poderes
    get = async (
            _request: FastifyRequest,
            reply: FastifyReply) => {
        const json = await this.AddressRepository.findAll();
        reply.status(200).send(json);
    };

    // GET /poderes/{id}
    getParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const json = await this.AddressRepository.findById(id);
        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Address not found' });
        }
    };

    // PUT /poderes/{id}
    putParamId = async (
            request: FastifyRequest<{
            Params: { id: string },
            Body: Prisma.AddressUpdateInput}>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const current = await this.AddressRepository.findById(id);
        if (!current) {
            return reply.status(404).send({ message: 'Address not found' });
        }
        if (!(await this.isOrganizer(request, current.eventId))) {
            return reply.status(403).send(FORBIDDEN);
        }

        try {
            const json = await this.AddressRepository.update(id, request.body);
            reply.status(200).send(json);
        } catch (error) {
            reply.status(404).send({ message: 'Address not found' });
        }
    };

    // DELETE /poderes/{id}
    deleteParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const current = await this.AddressRepository.findById(id);
        if (!current) {
            return reply.status(404).send({ message: 'Address not found' });
        }
        if (!(await this.isOrganizer(request, current.eventId))) {
            return reply.status(403).send(FORBIDDEN);
        }
        const json = await this.AddressRepository.delete(id);

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Address not found' });
        }
    };
}

// Exporta a instância do controller
export const addressController = new AddressController();