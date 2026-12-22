import { prisma } from "../../lib/prisma.js";
import type { Comment, Prisma } from "../../generated/prisma/client.js";

export class CommentRepository {
  public async findAll(): Promise<Comment[]> {
    return prisma.comment.findMany();
  }
  public async findById(id: string): Promise<Comment | null> {
    return prisma.comment.findUnique({ where: { id: id } });
  }
  public async create(data: Prisma.CommentUncheckedCreateInput): Promise<Comment> {
    return prisma.comment.create({ data });
  }
  public async update(
    id: string,
    data: Prisma.CommentUpdateInput,
  ): Promise<Comment> {
    return prisma.comment.update({ where: { id: id }, data });
  }
  public async delete(id: string): Promise<Comment> {
    return prisma.comment.delete({ where: { id: id } });
  }
}
