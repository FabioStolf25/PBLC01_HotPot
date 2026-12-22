import type { FastifyRequest, FastifyReply } from 'fastify';
import { currentUserId } from '../utils/currentUser.js';
import { NotificationRepository } from '../repositories/NotificationRepository.js';
import type { Prisma } from '../../generated/prisma/client.js';

export class NotificationController {
    private NotificationRepository = new NotificationRepository();

    // POST /eventos
    post = async (
            request: FastifyRequest<{ 
            Body: Prisma.NotificationUncheckedCreateInput }>,
            reply: FastifyReply) => {
        const notification = request.body;
        const json = await this.NotificationRepository.create({
            ...notification,
            userId: currentUserId(request),
        });
        reply.status(201).send(json);
    };

    // GET /poderes
    get = async (
            request: FastifyRequest,
            reply: FastifyReply) => {
        const json = await this.NotificationRepository.findAllByUser(currentUserId(request));
        reply.status(200).send(json);
    };

    // GET /poderes/{id}
    getParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const json = await this.NotificationRepository.findById(id);
        if (json && json.userId === currentUserId(request)) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Notification not found' });
        }
    };

    // PUT /poderes/{id}
    putParamId = async (
            request: FastifyRequest<{
            Params: { id: string },
            Body: Prisma.NotificationUpdateInput}>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const current = await this.NotificationRepository.findById(id);
        if (!current || current.userId !== currentUserId(request)) {
            return reply.status(404).send({ message: 'Notification not found' });
        }

        try {
            const json = await this.NotificationRepository.update(id, request.body);
            reply.status(200).send(json);
        } catch (error) {
            reply.status(404).send({ message: 'Notification not found' });
        }
    };

    // DELETE /poderes/{id}
    deleteParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const current = await this.NotificationRepository.findById(id);
        if (!current || current.userId !== currentUserId(request)) {
            return reply.status(404).send({ message: 'Notification not found' });
        }
        const json = await this.NotificationRepository.delete(id);

        if (json) {
            reply.status(200).send(json);
        } else {
            reply.status(404).send({ message: 'Notification not found' });
        }
    };
}

// Exporta a instância do controller
export const notificationController = new NotificationController();