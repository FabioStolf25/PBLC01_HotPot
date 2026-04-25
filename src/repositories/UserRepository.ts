import { prisma } from '../../lib/prisma.js'
import type { Prisma, User } from '../../generated/prisma/client.js';

export class UserRepository {
    public async findAll(): Promise<User[]> {
        return prisma.user.findMany();
    }
    public async findById(id: string): Promise<User | null> {
        return prisma.user.findUnique({ where: { id: id } });
    }
    public async create(data: Prisma.UserCreateInput): Promise<User> {
        return prisma.user.create({ data });
    }
    public async update(id: string,
        data: Prisma.UserUpdateInput): Promise<User> {
        return prisma.user.update({ where: { id: id }, data });
    }
    public async delete(id: string): Promise<User> {
        return prisma.user.delete({ where: { id: id } });
    }
}