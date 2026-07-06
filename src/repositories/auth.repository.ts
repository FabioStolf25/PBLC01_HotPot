import { prisma } from '../../lib/prisma.js';

export const findUserByEmail = async (email: string) =>
{
 return prisma.user.findUnique({ where: { email } });
};
