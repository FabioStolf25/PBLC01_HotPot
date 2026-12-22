export const joinRequestSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    status: { type: "string" },
    date: { type: "string", format: "date-time" },
    userId: { type: "string" },
    eventId: { type: "string" },
  },
} as const;

export const joinRequestBodySchema = {
  type: "object",
  required: ["eventId"],
  properties: { eventId: { type: "string" } },
} as const;

export const joinRequestDecisionSchema = {
  type: "object",
  required: ["status"],
  properties: { status: { type: "string", enum: ["Approved", "Declined"] } },
} as const;

const joinRequestIdParamsSchema = {
  type: "object",
  required: ["id"],
  properties: { id: { type: "string" } },
} as const;

export const getJoinRequestsSchema = {
  schema: {
    tags: ["JoinRequests"],
    summary: "List all join requests",
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: joinRequestSchema } },
  },
};

export const getJoinRequestByIdSchema = {
  schema: {
    tags: ["JoinRequests"],
    summary: "Get a join request by ID",
    params: joinRequestIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: joinRequestSchema },
  },
};

export const postJoinRequestSchema = {
  schema: {
    tags: ["JoinRequests"],
    summary: "Create a new join request",
    body: joinRequestBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 201: joinRequestSchema },
  },
};

export const putJoinRequestByIdSchema = {
  schema: {
    tags: ["JoinRequests"],
    summary: "Approve or decline a pending join request (organizer only)",
    params: joinRequestIdParamsSchema,
    body: joinRequestDecisionSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: joinRequestSchema },
  },
};

export const deleteJoinRequestByIdSchema = {
  schema: {
    tags: ["JoinRequests"],
    summary: "Delete a join request by ID",
    params: joinRequestIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: joinRequestSchema },
  },
};

export default joinRequestSchema;
