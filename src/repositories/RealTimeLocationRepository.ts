import { prisma } from "../../lib/prisma.js";
import type { RealTimeLocation, Prisma } from "../../generated/prisma/client.js";

export class RealTimeLocationRepository {
  public async findAllByUser(userId: string): Promise<RealTimeLocation[]> {
    return prisma.realTimeLocation.findMany({
      where: { userId },
    });
  }
  public async findById(id: string): Promise<RealTimeLocation | null> {
    return prisma.realTimeLocation.findUnique({ where: { id: id } });
  }
  public async create(data: Prisma.RealTimeLocationUncheckedCreateInput): Promise<RealTimeLocation> {
    return prisma.realTimeLocation.create({ data });
  }
  public async update(
    id: string,
    data: Prisma.RealTimeLocationUpdateInput,
  ): Promise<RealTimeLocation> {
    return prisma.realTimeLocation.update({ where: { id: id }, data });
  }
  public async delete(id: string): Promise<RealTimeLocation> {
    return prisma.realTimeLocation.delete({ where: { id: id } });
  }
}
