import type { FastifyInstance } from "fastify";
import { notificationController } from "../controllers/NotificationController";
import {
  deleteNotificationByIdSchema,
  getNotificationByIdSchema,
  getNotificationsSchema,
  postNotificationSchema,
  putNotificationByIdSchema,
} from "../schemas/notification.schema";

async function notificationRoutes(fastify: FastifyInstance) {
  fastify.get(
    "/notifications",
    getNotificationsSchema,
    notificationController.get,
  );
  fastify.get(
    "/notifications/:id",
    getNotificationByIdSchema,
    notificationController.getParamId,
  );
  fastify.post(
    "/notifications",
    postNotificationSchema,
    notificationController.post,
  );
  fastify.put(
    "/notifications/:id",
    putNotificationByIdSchema,
    notificationController.putParamId,
  );
  fastify.delete(
    "/notifications/:id",
    deleteNotificationByIdSchema,
    notificationController.deleteParamId,
  );
}

export default notificationRoutes;
