export const commentSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    content: { type: "string" },
    createdAt: { type: "string", format: "date-time" },
    authorId: { type: "string" },
    eventId: { type: "string" },
  },
} as const;

export const commentBodySchema = {
  type: "object",
  additionalProperties: false,
  required: ["content", "eventId"],
  properties: {
    content: { type: "string" },
    eventId: { type: "string" },
  },
} as const;

export const commentUpdateBodySchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    content: { type: "string" },
  },
} as const;

const commentIdParamsSchema = {
  type: "object",
  required: ["id"],
  properties: {
    id: { type: "string" },
  },
} as const;

export const getCommentSchema = {
  schema: {
    tags: ["Comments"],
    summary: "Lista todos os comentários",
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: commentSchema } },
  },
};

export const getCommentByIdSchema = {
  schema: {
    tags: ["Comments"],
    summary: "Obtém um comentário pelo ID",
    params: commentIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: commentSchema },
  },
};

export const postCommentSchema = {
  schema: {
    tags: ["Comments"],
    summary: "Cria um novo comentário",
    body: commentBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 201: commentSchema },
  },
};

export const putCommentByIdSchema = {
  schema: {
    tags: ["Comments"],
    summary: "Atualiza um comentário pelo ID",
    params: commentIdParamsSchema,
    body: commentUpdateBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 200: commentSchema },
  },
};

export const deleteCommentByIdSchema = {
  schema: {
    tags: ["Comments"],
    summary: "Exclui um comentário pelo ID",
    params: commentIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: commentSchema },
  },
};

export default commentSchema;
