export const addressSchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    street: { type: 'string' },
    number: { type: 'string' },
    city: { type: 'string' },
    state: { type: 'string' },
    country: { type: 'string' },
    cep: { type: 'string' },
    eventId: { type: 'string' },
  },
} as const;

export const addressBodySchema = {
  type: 'object',
  additionalProperties: false,
  required: ['street', 'number', 'city', 'state', 'country', 'cep', 'eventId'],
  properties: {
    street: { type: 'string' },
    number: { type: 'string' },
    city: { type: 'string' },
    state: { type: 'string' },
    country: { type: 'string' },
    cep: { type: 'string' },
    eventId: { type: 'string' },
  },
} as const;

export const addressUpdateBodySchema = {
  type: 'object',
  additionalProperties: false,
  required: ['street', 'number', 'city', 'state', 'country', 'cep'],
  properties: {
    street: { type: 'string' },
    number: { type: 'string' },
    city: { type: 'string' },
    state: { type: 'string' },
    country: { type: 'string' },
    cep: { type: 'string' },
  },
} as const;

const addressIdParamsSchema = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' },
  },
} as const;

export const getAddressSchema = {
  schema: {
    tags: ['Addresses'],
    summary: 'Lista todos os endereços',
    security: [{ bearerAuth: [] }],
    response: { 200: { type: 'array', items: addressSchema } },
  },
};

export const getAddressByIdSchema = {
  schema: {
    tags: ['Addresses'],
    summary: 'Obtém um endereço pelo ID',
    params: addressIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: addressSchema },
  },
};

export const postAddressSchema = {
  schema: {
    tags: ['Addresses'],
    summary: 'Cria um novo endereço',
    body: addressBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 201: addressSchema },
  },
};

export const putAddressByIdSchema = {
  schema: {
    tags: ['Addresses'],
    summary: 'Atualiza um endereço pelo ID',
    params: addressIdParamsSchema,
    body: addressUpdateBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 200: addressSchema },
  },
};

export const deleteAddressByIdSchema = {
  schema: {
    tags: ['Addresses'],
    summary: 'Exclui um endereço pelo ID',
    params: addressIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: addressSchema },
  },
};

export default addressSchema;
