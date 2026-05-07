import { prisma } from "../../lib/prisma.js";
import type { Message, Prisma } from "../../generated/prisma/client.js";

export class MessageRepository {
  public async findAll(): Promise<Message[]> {
    return prisma.message.findMany();
  }
  public async findById(id: string): Promise<Message | null> {
    return prisma.message.findUnique({ where: { id: id } });
  }
  public async create(data: Prisma.MessageCreateInput): Promise<Message> {
    return prisma.message.create({ data });
  }
  public async update(
    id: string,
    data: Prisma.MessageUpdateInput,
  ): Promise<Message> {
    return prisma.message.update({ where: { id: id }, data });
  }
  public async delete(id: string): Promise<Message> {
    return prisma.message.delete({ where: { id: id } });
  }
}
