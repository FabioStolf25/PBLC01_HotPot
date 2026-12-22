import { prisma } from "../../lib/prisma.js";
import type { Address, Prisma } from "../../generated/prisma/client.js";

export class AddressRepository {
  public async findAll(): Promise<Address[]> {
    return prisma.address.findMany();
  }
  public async findById(id: string): Promise<Address | null> {
    return prisma.address.findUnique({ where: { id: id } });
  }
  public async create(data: Prisma.AddressUncheckedCreateInput): Promise<Address> {
    return prisma.address.create({ data });
  }
  public async update(
    id: string,
    data: Prisma.AddressUpdateInput,
  ): Promise<Address> {
    return prisma.address.update({ where: { id: id }, data });
  }
  public async delete(id: string): Promise<Address> {
    return prisma.address.delete({ where: { id: id } });
  }
}
