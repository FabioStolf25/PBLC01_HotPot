import { prisma } from "../../lib/prisma.js";
import type { JoinRequest, Prisma } from "../../generated/prisma/client.js";

export class JoinRequestRepository {
  public async findAll(): Promise<JoinRequest[]> {
    return prisma.joinRequest.findMany();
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
