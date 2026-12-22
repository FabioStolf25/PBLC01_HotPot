import { prisma } from "../../lib/prisma.js";
import type { Message, Prisma } from "../../generated/prisma/client.js";

export class MessageRepository {
  public async findAllByUser(userId: string): Promise<Message[]> {
    return prisma.message.findMany({
      where: { OR: [{ senderId: userId }, { receiverId: userId }] },
    });
  }
  public async findById(id: string): Promise<Message | null> {
    return prisma.message.findUnique({ where: { id: id } });
  }
  public async create(data: Prisma.MessageUncheckedCreateInput): Promise<Message> {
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
