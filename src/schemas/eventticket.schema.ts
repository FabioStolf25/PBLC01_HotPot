export const eventTicketSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    code: { type: "string" },
    status: { type: "string" },
    purchaseDate: { type: "string" },
    pricePaid: { type: "number" },
    userId: { type: "string" },
    eventId: { type: "string" },
  },
} as const;

export const eventTicketBodySchema = {
  type: "object",
  additionalProperties: false,
  required: ["eventId", "status"],
  properties: {
    code: { type: "string" },
    status: { type: "string" },
    pricePaid: { type: "number" },
    eventId: { type: "string" },
  },
} as const;

export const eventTicketUpdateBodySchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    code: { type: "string" },
    status: { type: "string" },
    pricePaid: { type: "number" },
  },
} as const;

const eventTicketIdParamsSchema = {
  type: "object",
  required: ["id"],
  properties: { id: { type: "string" } },
} as const;

export const getEventTicketsSchema = {
  schema: {
    tags: ["Event Tickets"],
    summary: "List all event tickets",
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: eventTicketSchema } },
  },
};

export const getEventTicketByIdSchema = {
  schema: {
    tags: ["Event Tickets"],
    summary: "Get an event ticket by ID",
        security: [{ bearerAuth: [] }],
    params: eventTicketIdParamsSchema,
    response: { 200: eventTicketSchema },
  },
};

export const postEventTicketSchema = {
  schema: {
    tags: ["Event Tickets"],
    summary: "Create a new event ticket",
        security: [{ bearerAuth: [] }],
    body: eventTicketBodySchema,
    response: { 201: eventTicketSchema },
  },
};

export const putEventTicketByIdSchema = {
  schema: {
    tags: ["Event Tickets"],
    summary: "Update an event ticket by ID",
        security: [{ bearerAuth: [] }],
    params: eventTicketIdParamsSchema,
    body: eventTicketUpdateBodySchema,
    response: { 200: eventTicketSchema },
  },
};

export const deleteEventTicketByIdSchema = {
  schema: {
    tags: ["Event Tickets"],
    summary: "Delete an event ticket by ID",
        security: [{ bearerAuth: [] }],
    params: eventTicketIdParamsSchema,
    response: { 200: eventTicketSchema },
  },
};

export default eventTicketSchema;
