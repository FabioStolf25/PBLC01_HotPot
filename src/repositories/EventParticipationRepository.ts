import { prisma } from "../../lib/prisma.js";
import type {
  Event,
  JoinRequest,
  Prisma,
  StatusEnum,
} from "../../generated/prisma/client.js";

// Status de solicitação que contam como participação confirmada
const CONFIRMED: StatusEnum[] = ["Approved", "Active"];
// Status de evento que aceitam inscrições
const OPEN_EVENT: StatusEnum[] = ["Approved", "Active"];

export type ParticipationResult =
  | { ok: true; request: JoinRequest }
  | { ok: false; code: 403 | 404 | 409; message: string };

const fail = (
  code: 403 | 404 | 409,
  message: string,
): ParticipationResult => ({ ok: false, code, message });

const authorSelect = { author: { select: { id: true, name: true } } } as const;

export class EventParticipationRepository {
  // Evento com endereço, interesses e a situação do usuário logado
  public async findDetails(eventId: string, userId: string) {
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: {
        address: true,
        interests: true,
        organizer: { select: { id: true, name: true } },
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
      isOrganizer: event.organizerId === userId,
    };
  }

  // Eventos públicos confirmam a inscrição na hora; os privados criam um
  // pedido pendente para o organizador. A linha do evento fica travada durante a
  // transação para que cliques simultâneos não dupliquem a inscrição nem
  // ultrapassem o limite de vagas.
  public async join(
    eventId: string,
    userId: string,
  ): Promise<ParticipationResult> {
    return prisma.$transaction(async (tx) => {
      const event = await this.lockEvent(tx, eventId);
      if (!event) return fail(404, "Evento não encontrado.");
      if (event.organizerId === userId) {
        return fail(409, "Você é o organizador deste evento.");
      }

      const existing = await tx.joinRequest.findFirst({
        where: { eventId, userId },
      });
      if (existing) {
        return fail(409, "Você já tem uma inscrição neste evento.");
      }
      if (!this.isOpen(event)) {
        return fail(409, "As inscrições para este evento estão encerradas.");
      }
      const needsApproval = event.privacy === "Private";
      if (needsApproval && !event.organizerId) {
        return fail(409, "Este evento não tem organizador para aprovar pedidos.");
      }
      if (await this.isFull(tx, event)) {
        return fail(409, "O evento está lotado.");
      }

      const request = await tx.joinRequest.create({
        data: {
          eventId,
          userId,
          status: needsApproval ? "Pending" : "Approved",
          date: new Date(),
        },
      });
      return { ok: true, request };
    });
  }

  // Pedidos pendentes, do mais antigo ao mais novo
  public async findPending(eventId: string) {
    return prisma.joinRequest.findMany({
      where: { eventId, status: "Pending" },
      include: { user: { select: { id: true, name: true } } },
      orderBy: { date: "asc" },
    });
  }

  // Aprova ou recusa um pedido pendente. Só o organizador pode decidir.
  public async decide(
    requestId: string,
    organizerId: string,
    status: "Approved" | "Declined",
  ): Promise<ParticipationResult> {
    return prisma.$transaction(async (tx) => {
      const target = await tx.joinRequest.findUnique({
        where: { id: requestId },
      });
      const event = target && (await this.lockEvent(tx, target.eventId));
      if (!event) return fail(404, "Pedido não encontrado.");
      if (event.organizerId !== organizerId) {
        return fail(403, "Só o organizador pode responder aos pedidos.");
      }
      if (status === "Approved" && (await this.isFull(tx, event))) {
        return fail(409, "O evento está lotado.");
      }

      // O filtro por Pending evita responder a um pedido já cancelado
      const [request] = await tx.joinRequest.updateManyAndReturn({
        where: { id: requestId, status: "Pending" },
        data: { status },
      });
      if (!request) return fail(409, "Este pedido não está mais pendente.");
      return { ok: true, request };
    });
  }

  public async findOrganizerId(eventId: string) {
    return prisma.event.findUnique({
      where: { id: eventId },
      select: { organizerId: true },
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

  private async lockEvent(
    tx: Prisma.TransactionClient,
    eventId: string,
  ): Promise<Event | null> {
    await tx.$queryRaw`SELECT id FROM "Event" WHERE id = ${eventId} FOR UPDATE`;
    return tx.event.findUnique({ where: { id: eventId } });
  }

  private async isFull(
    tx: Prisma.TransactionClient,
    event: Event,
  ): Promise<boolean> {
    if (event.guestsLimit === null) return false;
    const confirmed = await tx.joinRequest.count({
      where: { eventId: event.id, status: { in: CONFIRMED } },
    });
    return confirmed >= event.guestsLimit;
  }

  private isOpen(event: { status: StatusEnum; date: Date }): boolean {
    return OPEN_EVENT.includes(event.status) && event.date > new Date();
  }
}
