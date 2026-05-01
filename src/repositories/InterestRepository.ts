import { prisma } from "../../lib/prisma.js";
import type { Interest, Prisma } from "../../generated/prisma/client.js";

export class InterestRepository {
  public async findAll(): Promise<Interest[]> {
    return prisma.interest.findMany();
  }
  public async findById(id: string): Promise<Interest | null> {
    return prisma.interest.findUnique({ where: { id: id } });
  }
  public async create(data: Prisma.InterestCreateInput): Promise<Interest> {
    return prisma.interest.create({ data });
  }
  public async update(
    id: string,
    data: Prisma.InterestUpdateInput,
  ): Promise<Interest> {
    return prisma.interest.update({ where: { id: id }, data });
  }
  public async delete(id: string): Promise<Interest> {
    return prisma.interest.delete({ where: { id: id } });
  }
}
