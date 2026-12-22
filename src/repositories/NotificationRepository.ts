import { prisma } from "../../lib/prisma.js";
import type { Notification, Prisma } from "../../generated/prisma/client.js";

export class NotificationRepository {
  public async findAllByUser(userId: string): Promise<Notification[]> {
    return prisma.notification.findMany({
      where: { userId },
    });
  }
  public async findById(id: string): Promise<Notification | null> {
    return prisma.notification.findUnique({ where: { id: id } });
  }
  public async create(data: Prisma.NotificationUncheckedCreateInput): Promise<Notification> {
    return prisma.notification.create({ data });
  }
  public async update(
    id: string,
    data: Prisma.NotificationUpdateInput,
  ): Promise<Notification> {
    return prisma.notification.update({ where: { id: id }, data });
  }
  public async delete(id: string): Promise<Notification> {
    return prisma.notification.delete({ where: { id: id } });
  }
}
