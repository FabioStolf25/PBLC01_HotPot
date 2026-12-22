import { prisma } from "../../lib/prisma.js";
import type { EventTicket, Prisma } from "../../generated/prisma/client.js";

export class EventTicketRepository {
  public async findAllByUser(userId: string): Promise<EventTicket[]> {
    return prisma.eventTicket.findMany({
      where: { userId },
    });
  }
  public async findById(id: string): Promise<EventTicket | null> {
    return prisma.eventTicket.findUnique({ where: { id: id } });
  }
  public async create(data: Prisma.EventTicketUncheckedCreateInput): Promise<EventTicket> {
    return prisma.eventTicket.create({ data });
  }
  public async update(
    id: string,
    data: Prisma.EventTicketUpdateInput,
  ): Promise<EventTicket> {
    return prisma.eventTicket.update({ where: { id: id }, data });
  }
  public async delete(id: string): Promise<EventTicket> {
    return prisma.eventTicket.delete({ where: { id: id } });
  }
}
