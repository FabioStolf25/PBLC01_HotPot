export const notificationSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    title: { type: "string" },
    content: { type: "string" },
    readAt: { type: ["string", "null"], format: "date-time" },
    type: { type: "string" },
    createdAt: { type: "string", format: "date-time" },
    userId: { type: "string" },
  },
  required: ["id", "title", "content", "type", "createdAt", "userId"],
} as const;

export const notificationBodySchema = {
  type: "object",
  additionalProperties: false,
  required: ["title", "content", "type"],
  properties: {
    title: { type: "string" },
    content: { type: "string" },
    readAt: { type: ["string", "null"], format: "date-time" },
    type: { type: "string" },
  },
} as const;

export const notificationUpdateBodySchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    title: { type: "string" },
    content: { type: "string" },
    readAt: { type: ["string", "null"], format: "date-time" },
    type: { type: "string" },
  },
} as const;

const notificationIdParamsSchema = {
  type: "object",
  required: ["id"],
  properties: { id: { type: "string" } },
} as const;

export const getNotificationsSchema = {
  schema: {
    tags: ["Notifications"],
    summary: "List all notifications",
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: notificationSchema } },
  },
};

export const getNotificationByIdSchema = {
  schema: {
    tags: ["Notifications"],
    summary: "Get a notification by ID",
    params: notificationIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: notificationSchema },
  },
};

export const postNotificationSchema = {
  schema: {
    tags: ["Notifications"],
    summary: "Create a new notification",
    body: notificationBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 201: notificationSchema },
  },
};

export const putNotificationByIdSchema = {
  schema: {
    tags: ["Notifications"],
    summary: "Update a notification by ID",
    params: notificationIdParamsSchema,
    body: notificationUpdateBodySchema,
    security: [{ bearerAuth: [] }],
    response: { 200: notificationSchema },
  },
};

export const deleteNotificationByIdSchema = {
  schema: {
    tags: ["Notifications"],
    summary: "Delete a notification by ID",
    params: notificationIdParamsSchema,
    security: [{ bearerAuth: [] }],
    response: { 200: notificationSchema },
  },
};

export default notificationSchema;
