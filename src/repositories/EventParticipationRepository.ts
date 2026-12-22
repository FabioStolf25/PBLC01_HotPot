import { prisma } from "../../lib/prisma.js";
import type { Prisma, StatusEnum } from "../../generated/prisma/client.js";

// Status de solicitação que contam como participação confirmada
const CONFIRMED: StatusEnum[] = ["Approved", "Active"];
// Status de evento que aceitam inscrições
const OPEN_EVENT: StatusEnum[] = ["Approved", "Active"];

export type JoinResult =
  | { ok: true }
  | { ok: false; code: 404 | 409; message: string };

const authorSelect = { author: { select: { id: true, name: true } } } as const;

export class EventParticipationRepository {
  // Evento com endereço, interesses e a situação do usuário logado
  public async findDetails(eventId: string, userId: string) {
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: {
        address: true,
        interests: true,
        joinRequests: { where: { userId }, orderBy: { date: "desc" }, take: 1 },
        _count: {
          select: { joinRequests: { where: { status: { in: CONFIRMED } } } },
        },
      },
    });
    if (!event) return null;

    const { joinRequests, _count, ...data } = event;
    return {
      ...data,
      participantsCount: _count.joinRequests,
      registrationStatus: joinRequests[0]?.status ?? null,
      registrationOpen: this.isOpen(event),
    };
  }

  // Inscreve o usuário na hora. A linha do evento fica travada durante a
  // transação para que cliques simultâneos não dupliquem a inscrição nem
  // ultrapassem o limite de vagas.
  public async join(eventId: string, userId: string): Promise<JoinResult> {
    return prisma.$transaction(async (tx): Promise<JoinResult> => {
      await tx.$queryRaw`SELECT id FROM "Event" WHERE id = ${eventId} FOR UPDATE`;

      const event = await tx.event.findUnique({ where: { id: eventId } });
      if (!event) {
        return { ok: false, code: 404, message: "Evento não encontrado." };
      }

      const existing = await tx.joinRequest.findFirst({
        where: { eventId, userId },
      });
      if (existing) {
        return {
          ok: false,
          code: 409,
          message: "Você já tem uma inscrição neste evento.",
        };
      }
      if (!this.isOpen(event)) {
        return {
          ok: false,
          code: 409,
          message: "As inscrições para este evento estão encerradas.",
        };
      }
      if (event.guestsLimit !== null) {
        const confirmed = await tx.joinRequest.count({
          where: { eventId, status: { in: CONFIRMED } },
        });
        if (confirmed >= event.guestsLimit) {
          return { ok: false, code: 409, message: "O evento está lotado." };
        }
      }

      const data: Prisma.JoinRequestUncheckedCreateInput = {
        eventId,
        userId,
        status: "Approved",
        date: new Date(),
      };
      await tx.joinRequest.create({ data });
      return { ok: true };
    });
  }

  // Remove a inscrição confirmada ou pendente. Uma solicitação recusada
  // permanece, para que não seja possível contornar a recusa.
  public async leave(eventId: string, userId: string): Promise<boolean> {
    const { count } = await prisma.joinRequest.deleteMany({
      where: { eventId, userId, status: { in: [...CONFIRMED, "Pending"] } },
    });
    return count > 0;
  }

  public async findComments(eventId: string) {
    return prisma.comment.findMany({
      where: { eventId },
      include: authorSelect,
      orderBy: { createdAt: "desc" },
    });
  }

  public async createComment(
    eventId: string,
    authorId: string,
    content: string,
  ) {
    return prisma.comment.create({
      data: { eventId, authorId, content },
      include: authorSelect,
    });
  }

  public async eventExists(eventId: string): Promise<boolean> {
    return (await prisma.event.count({ where: { id: eventId } })) > 0;
  }

  private isOpen(event: { status: StatusEnum; date: Date }): boolean {
    return OPEN_EVENT.includes(event.status) && event.date > new Date();
  }
}
