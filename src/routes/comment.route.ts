import type { FastifyInstance } from "fastify";
import { addressController } from "../controllers/AddressController";
import {
  deleteCommentByIdSchema,
  getCommentByIdSchema,
  getCommentSchema,
  postCommentSchema,
  putCommentByIdSchema,
} from "../schemas/comment.schema";
import { commentController } from "../controllers/CommentController";

async function commentRoutes(fastify: FastifyInstance) {
  fastify.get("/comments", getCommentSchema, commentController.get);
  fastify.get(
    "/comments/:id",
    getCommentByIdSchema,
    commentController.getParamId,
  );
  fastify.post("/comments", postCommentSchema, commentController.post);
  fastify.put(
    "/comments/:id",
    putCommentByIdSchema,
    commentController.putParamId,
  );
  fastify.delete(
    "/comments/:id",
    deleteCommentByIdSchema,
    commentController.deleteParamId,
  );
}

export default commentRoutes;
