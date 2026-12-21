export const userSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    email: { type: "string", format: "email" },
    contactInformation: { type: "string" },
    password: { type: "string" },
    biometryToken: { type: "string" },
    type: { type: "string" },

    age: { type: "integer" },
    cpf: { type: "string" },
    occupation: { type: "string" },

    cnpj: { type: "string" },
    items: { type: "array", items: { type: "string" } },

    realTimeLocation: { type: ["object", "null"] },
    joinRequests: { type: "array", items: { type: "string" } },
    interests: { type: "array", items: { type: "string" } },
    notifications: { type: "array", items: { type: "string" } },
    eventTickets: { type: "array", items: { type: "string" } },
    comments: { type: "array", items: { type: "string" } },
    reviewsGiven: { type: "array", items: { type: "string" } },
    reviewsReceived: { type: "array", items: { type: "string" } },
    sentMessages: { type: "array", items: { type: "string" } },
    receivedMessages: { type: "array", items: { type: "string" } },
  },
} as const;

export const userBodySchema = {
  type: "object",
  required: ["name", "email", "contactInformation", "password"],
  properties: {
    name: { type: "string" },
    email: { type: "string", format: "email" },
    contactInformation: { type: "string" },
    password: { type: "string" },
    biometryToken: { type: "string" },
    type: { type: "string" },

    age: { type: "integer" },
    cpf: { type: "string" },
    occupation: { type: "string" },

    cnpj: { type: "string" },
    items: { type: "array", items: { type: "string" } },
  },
} as const;

export const userUpdateBodySchema = {
  type: "object",
  properties: {
    name: { type: "string" },
    email: { type: "string", format: "email" },
    contactInformation: { type: "string" },
    password: { type: "string" },
    type: { type: "string" },

    age: { type: "integer" },
    cpf: { type: "string" },
    occupation: { type: "string" },

    cnpj: { type: "string" },
    items: { type: "array", items: { type: "string" } },
  },
} as const;

const userIdParamsSchema = {
  type: "object",
  required: ["id"],
  properties: {
    id: { type: "string" },
  },
} as const;

export const getUsersSchema = {
  schema: {
    tags: ["Users"],
    summary: "Lista todos os usuários",
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: userSchema } },
  },
};

export const getUserByIdSchema = {
  schema: {
    tags: ["Users"],
    summary: "Obtém um usuário pelo ID",
    params: userIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: userSchema },
  },
};

export const postUserSchema = {
  schema: {
    tags: ["Users"],
    summary: "Cria um novo usuário",
    body: userBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 201: userSchema },
  },
};

export const putUserByIdSchema = {
  schema: {
    tags: ["Users"],
    summary: "Atualiza um usuário pelo ID",
    params: userIdParamsSchema,
    body: userUpdateBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 200: userSchema },
  },
};

export const deleteUserByIdSchema = {
  schema: {
    tags: ["Users"],
    summary: "Exclui um usuário pelo ID",
    params: userIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: userSchema },
  },
};

export default userSchema;
