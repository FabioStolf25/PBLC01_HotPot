import type { FastifyRequest, FastifyReply } from 'fastify';
import { AddressRepository } from '../repositories/AddressRepository.js';
import type { Prisma } from '../../generated/prisma/client.js';

export class AddressController {
    private AddressRepository = new AddressRepository();

    // POST /eventos
    post = async (
            request: FastifyRequest<{ 
            Body: Prisma.AddressCreateInput }>,
            reply: FastifyReply) => {
        const address = request.body;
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