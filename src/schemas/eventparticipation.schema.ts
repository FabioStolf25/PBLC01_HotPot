import { eventSchema } from "./event.schema";

const params = {
  type: "object",
  required: ["id"],
  properties: { id: { type: "string" } },
} as const;

const messageSchema = {
  type: "object",
  properties: { message: { type: "string" } },
} as const;

const eventDetailsSchema = {
  type: "object",
  properties: {
    ...eventSchema.properties,
    address: {
      type: "object",
      nullable: true,
      properties: {
        street: { type: "string" },
        number: { type: "string" },
        city: { type: "string" },
        state: { type: "string" },
        country: { type: "string" },
        cep: { type: "string" },
      },
    },
    interests: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          icon: { type: "string" },
          category: { type: "string" },
        },
      },
    },
    organizer: {
      type: "object",
      nullable: true,
      properties: { id: { type: "string" }, name: { type: "string" } },
    },
    isOrganizer: { type: "boolean" },
    participantsCount: { type: "integer" },
    registrationStatus: { type: "string", nullable: true },
    registrationOpen: { type: "boolean" },
  },
} as const;

const eventCommentSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    content: { type: "string" },
    createdAt: { type: "string", format: "date-time" },
    author: {
      type: "object",
      properties: { id: { type: "string" }, name: { type: "string" } },
    },
  },
} as const;

const base = { params, security: [{ bearerAuth: [] }] };

export const getEventDetailsSchema = {
  schema: {
    ...base,
    tags: ["Events"],
    summary: "Detalhes do evento e situação do usuário logado",
    response: { 200: eventDetailsSchema, 404: messageSchema },
  },
};

export const postRegistrationSchema = {
  schema: {
    ...base,
    tags: ["Events"],
    summary: "Inscreve o usuário logado ou, em evento privado, envia o pedido",
    response: {
      201: eventDetailsSchema,
      404: messageSchema,
      409: messageSchema,
    },
  },
};

export const deleteRegistrationSchema = {
  schema: {
    ...base,
    tags: ["Events"],
    summary: "Cancela a inscrição do usuário logado",
    response: { 200: eventDetailsSchema, 404: messageSchema },
  },
};

export const getEventRequestsSchema = {
  schema: {
    ...base,
    tags: ["Events"],
    summary: "Lista os pedidos pendentes (só para o organizador)",
    response: {
      200: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            date: { type: "string", format: "date-time" },
            user: {
              type: "object",
              properties: { id: { type: "string" }, name: { type: "string" } },
            },
          },
        },
      },
      403: messageSchema,
      404: messageSchema,
    },
  },
};

export const getEventCommentsSchema = {
  schema: {
    ...base,
    tags: ["Events"],
    summary: "Lista os comentários do evento, do mais novo ao mais antigo",
    response: {
      200: { type: "array", items: eventCommentSchema },
      404: messageSchema,
    },
  },
};

export const postEventCommentSchema = {
  schema: {
    ...base,
    tags: ["Events"],
    summary: "Comenta no evento como o usuário logado",
    body: {
      type: "object",
      required: ["content"],
      properties: {
        content: { type: "string", maxLength: 1000, pattern: "\\S" },
      },
    },
    response: { 201: eventCommentSchema, 404: messageSchema },
  },
};
