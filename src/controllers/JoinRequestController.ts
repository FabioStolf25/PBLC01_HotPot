import type { FastifyRequest, FastifyReply } from 'fastify';
import { JoinRequestRepository } from '../repositories/JoinRequestRepository.js';
import { EventParticipationRepository } from '../repositories/EventParticipationRepository.js';

const userIdOf = (request: unknown): string =>
    (request as { user: { id: string } }).user.id;

export class JoinRequestController {
    private joinRequestRepository = new JoinRequestRepository();
    private participation = new EventParticipationRepository();

    // POST /eventos
    post = async (
            request: FastifyRequest<{ 
            Body: { eventId: string } }>,
            reply: FastifyReply) => {
        // Usuário e status não vêm do corpo: valem as regras de inscrição do evento
        const result = await this.participation.join(request.body.eventId, userIdOf(request));
        if (result.ok) {
            reply.status(201).send(result.request);
        } else {
            reply.status(result.code).send({ message: result.message });
        }
    };

    // GET /poderes
    get = async (
            request: FastifyRequest,
            reply: FastifyReply) => {
        const json = await this.joinRequestRepository.findAllVisibleTo(userIdOf(request));
        reply.status(200).send(json);
    };

    // GET /poderes/{id}
    getParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const json = await this.joinRequestRepository.findVisibleTo(id, userIdOf(request));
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
            Body: { status: 'Approved' | 'Declined' }}>,
            reply: FastifyReply) => {
        const { id } = request.params;

        const result = await this.participation.decide(id, userIdOf(request), request.body.status);
        if (result.ok) {
            reply.status(200).send(result.request);
        } else {
            reply.status(result.code).send({ message: result.message });
        }
    };

    // DELETE /poderes/{id}
    deleteParamId = async (
            request: FastifyRequest<{ 
            Params: { id: string } }>,
            reply: FastifyReply) => {
        const { id } = request.params;
        const joinRequest = await this.joinRequestRepository.findById(id);
        // Cada pessoa cancela só a própria inscrição, e uma recusa não pode ser apagada
        if (
            joinRequest?.userId === userIdOf(request) &&
            (await this.participation.leave(joinRequest.eventId, joinRequest.userId))
        ) {
            reply.status(200).send(joinRequest);
        } else {
            reply.status(404).send({ message: 'Join request not found' });
        }
    };
}

// Exporta a instância do controller
export const joinRequestController = new JoinRequestController();