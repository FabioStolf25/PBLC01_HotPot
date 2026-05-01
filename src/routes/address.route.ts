import type { FastifyInstance } from "fastify";
import { addressController } from "../controllers/AddressController";
import {
  deleteAddressByIdSchema,
  getAddressByIdSchema,
  getAddressSchema,
  postAddressSchema,
  putAddressByIdSchema,
} from "../schemas/address.schema";

async function addressRoutes(fastify: FastifyInstance) {
  fastify.get("/addresses", getAddressSchema, addressController.get);
  fastify.get(
    "/addresses/:id",
    getAddressByIdSchema,
    addressController.getParamId,
  );
  fastify.post("/addresses", postAddressSchema, addressController.post);
  fastify.put(
    "/addresses/:id",
    putAddressByIdSchema,
    addressController.putParamId,
  );
  fastify.delete(
    "/addresses/:id",
    deleteAddressByIdSchema,
    addressController.deleteParamId,
  );
}

export default addressRoutes;
