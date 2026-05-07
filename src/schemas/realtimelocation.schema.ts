export const realTimeLocationSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    latitude: { type: "number" },
    longitude: { type: "number" },
    userId: { type: "string" },
  },
} as const;

export const realTimeLocationBodySchema = {
  type: "object",
  required: ["userId"],
  properties: {
    latitude: { type: "number" },
    longitude: { type: "number" },
    userId: { type: "string" },
  },
} as const;

const realTimeLocationIdParamsSchema = {
  type: "object",
  required: ["id"],
  properties: { id: { type: "string" } },
} as const;

export const getRealTimeLocationsSchema = {
  schema: {
    tags: ["RealTimeLocation"],
    summary: "List all real time locations",
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: realTimeLocationSchema } },
  },
};

export const getRealTimeLocationByIdSchema = {
  schema: {
    tags: ["RealTimeLocation"],
    summary: "Get a real time location by ID",
    params: realTimeLocationIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: realTimeLocationSchema },
  },
};

export const postRealTimeLocationSchema = {
  schema: {
    tags: ["RealTimeLocation"],
    summary: "Create a new real time location",
    body: realTimeLocationBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 201: realTimeLocationSchema },
  },
};

export const putRealTimeLocationByIdSchema = {
  schema: {
    tags: ["RealTimeLocation"],
    summary: "Update a real time location by ID",
    params: realTimeLocationIdParamsSchema,
    body: realTimeLocationBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 200: realTimeLocationSchema },
  },
};

export const deleteRealTimeLocationByIdSchema = {
  schema: {
    tags: ["RealTimeLocation"],
    summary: "Delete a real time location by ID",
    params: realTimeLocationIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: realTimeLocationSchema },
  },
};

export default realTimeLocationSchema;
