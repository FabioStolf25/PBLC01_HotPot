import { prisma } from "../../lib/prisma.js";
import type { Event, Prisma } from "../../generated/prisma/client.js";

export class EventRepository {
  public async findAll(): Promise<Event[]> {
    return prisma.event.findMany();
  }
  public async findById(id: string): Promise<Event | null> {
    return prisma.event.findUnique({ where: { id: id } });
  }
  public async create(data: Prisma.EventCreateInput): Promise<Event> {
    return prisma.event.create({ data });
  }
  public async update(
    id: string,
    data: Prisma.EventUpdateInput,
  ): Promise<Event> {
    return prisma.event.update({ where: { id: id }, data });
  }
  public async delete(id: string): Promise<Event> {
    return prisma.event.delete({ where: { id: id } });
  }
}
