import { prisma } from "../../lib/prisma.js";
import type { JoinRequest, Prisma } from "../../generated/prisma/client.js";

// Um pedido é visível para quem o fez e para o organizador do evento
const visibleTo = (userId: string) => ({
  OR: [{ userId }, { event: { organizerId: userId } }],
});

export class JoinRequestRepository {
  public async findAllVisibleTo(userId: string): Promise<JoinRequest[]> {
    return prisma.joinRequest.findMany({ where: visibleTo(userId) });
  }
  public async findVisibleTo(
    id: string,
    userId: string,
  ): Promise<JoinRequest | null> {
    return prisma.joinRequest.findFirst({ where: { id, ...visibleTo(userId) } });
  }
  public async findById(id: string): Promise<JoinRequest | null> {
    return prisma.joinRequest.findUnique({ where: { id: id } });
  }
  public async create(data: Prisma.JoinRequestCreateInput): Promise<JoinRequest> {
    return prisma.joinRequest.create({ data });
  }
  public async update(
    id: string,
    data: Prisma.JoinRequestUpdateInput,
  ): Promise<JoinRequest> {
    return prisma.joinRequest.update({ where: { id: id }, data });
  }
  public async delete(id: string): Promise<JoinRequest> {
    return prisma.joinRequest.delete({ where: { id: id } });
  }
}
