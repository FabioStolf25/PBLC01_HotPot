import { prisma} from '../../lib/prisma.js';

export const findUserByName = async (name: string) =>
{
 return prisma.user.findUnique({ where: { name } });
};
