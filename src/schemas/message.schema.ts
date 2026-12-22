export const messageSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    content: { type: "string" },
    sentAt: { type: "string" },
    senderId: { type: "string" },
    receiverId: { type: "string" },
  },
} as const;

export const messageBodySchema = {
  type: "object",
  additionalProperties: false,
  required: ["content", "receiverId"],
  properties: {
    content: { type: "string" },
    receiverId: { type: "string" },
  },
} as const;

export const messageUpdateBodySchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    content: { type: "string" },
  },
} as const;

const messageIdParamsSchema = {
  type: "object",
  required: ["id"],
  properties: { id: { type: "string" } },
} as const;

export const getMessagesSchema = {
  schema: {
    tags: ["Messages"],
    summary: "List all messages",
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: messageSchema } },
  },
};

export const getMessageByIdSchema = {
  schema: {
    tags: ["Messages"],
    summary: "Get a message by ID",
    params: messageIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: messageSchema },
  },
};

export const postMessageSchema = {
  schema: {
    tags: ["Messages"],
    summary: "Create a new message",
    body: messageBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 201: messageSchema },
  },
};

export const putMessageByIdSchema = {
  schema: {
    tags: ["Messages"],
    summary: "Update a message by ID",
    params: messageIdParamsSchema,
    security: [{ bearerAuth: [] }],
    body: messageUpdateBodySchema,
    response: { 200: messageSchema },
  },
};

export const deleteMessageByIdSchema = {
  schema: {
    tags: ["Messages"],
    summary: "Delete a message by ID",
    params: messageIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: messageSchema },
  },
};

export default messageSchema;
