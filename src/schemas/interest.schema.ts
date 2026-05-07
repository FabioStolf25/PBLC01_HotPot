export const interestSchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    category: { type: 'string' },
    name: { type: 'string' },
    icon: { type: 'string' },
  },
} as const;

export const interestBodySchema = {
  type: 'object',
  required: ['category', 'name', 'icon'],
  properties: {
    category: { type: 'string' },
    name: { type: 'string' },
    icon: { type: 'string' },
  },
} as const;

const interestIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: { id: { type: 'string' } },
} as const;

export const getInterestsSchema = {
  schema: {
    tags: ['Interests'],
    summary: 'List all interests',
    security: [{ bearerAuth: [] }],
    response: { 200: { type: 'array', items: interestSchema } },
  },
};

export const getInterestByIdSchema = {
  schema: {
    tags: ['Interests'],
    summary: 'Get an interest by ID',
    params: interestIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: interestSchema },
  },
};

export const postInterestSchema = {
  schema: {
    tags: ['Interests'],
    summary: 'Create a new interest',
    body: interestBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 201: interestSchema },
  },
};

export const putInterestByIdSchema = {
  schema: {
    tags: ['Interests'],
    summary: 'Update an interest by ID',
    params: interestIdParamsSchema,
    body: interestBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 200: interestSchema },
  },
};

export const deleteInterestByIdSchema = {
  schema: {
    tags: ['Interests'],
    summary: 'Delete an interest by ID',
    params: interestIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: interestSchema },
  },
};

export default interestSchema;
