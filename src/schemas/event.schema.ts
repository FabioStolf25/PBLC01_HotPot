export const eventSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    title: { type: "string" },
    date: { type: "string", format: "date-time" },
    description: { type: "string" },
    status: { type: "string" },
    type: { type: "string" },

    address: { type: "object", nullable: true },
    interests: { type: "array", items: { type: "string" } },

    privacy: { type: "string", nullable: true },
    guestsLimit: { type: "integer", nullable: true },

    ticketPrice: { type: "number", nullable: true },
    lots: { type: "integer", nullable: true },
    biometryRequired: { type: "boolean", nullable: true },
  },
} as const;

export const eventBodySchema = {
  type: "object",
  required: ["title", "date", "description", "status", "type"],
  properties: {
    title: { type: "string" },
    date: { type: "string", format: "date-time" },
    description: { type: "string" },
    status: { type: "string" },
    type: { type: "string" },
  },
} as const;

const eventIdParamsSchema = {
  type: "object",
  required: ["id"],
  properties: { id: { type: "string" } },
} as const;

export const getEventsSchema = {
  schema: {
    tags: ["Events"],
    summary: "List all events",
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: eventSchema } },
  },
};

export const getEventByIdSchema = {
  schema: {
    tags: ["Events"],
    summary: "Get an event by ID",
    params: eventIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: eventSchema },
  },
};

export const postEventSchema = {
  schema: {
    tags: ["Events"],
    summary: "Create a new event",
    body: eventBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 201: eventSchema },
  },
};

export const putEventByIdSchema = {
  schema: {
    tags: ["Events"],
    summary: "Update an event by ID",
    params: eventIdParamsSchema,
    body: eventBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 200: eventSchema },
  },
};

export const deleteEventByIdSchema = {
  schema: {
    tags: ["Events"],
    summary: "Delete an event by ID",
    params: eventIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: eventSchema },
  },
};

export default eventSchema;
