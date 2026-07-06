import Fastify from "fastify";
import cors from "@fastify/cors";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import authRoutes from "./routes/auth.route.js";
import homeRoutes from "./routes/home.route.js";
import addressRoutes from "./routes/address.route.js";
import commentRoutes from "./routes/comment.route.js";
import eventRoutes from "./routes/event.route.js";
import eventTicketRoutes from "./routes/eventticket.route.js";
import interestRoutes from "./routes/interest.route.js";
import joinRequestRoutes from "./routes/joinrequest.route.js";
import messageRoutes from "./routes/message.route.js";
import notificationRoutes from "./routes/notification.route.js";
import realTimeLocationRoutes from "./routes/realtimelocation.route.js";
import userRoutes from "./routes/user.route.js";
import { authMiddleware } from "./middleware/middleware.js";

const app = Fastify({ logger: true });
await app.register(cors, {
  origin: "*",
  methods: "*",
});
await app.register(cors, {
  origin: (origin, cb) => {
    if (!origin || origin === 'http://localhost:5173' || origin === 'http://localhost:3000') {
      cb(null, true)
      return
    }
    cb(new Error("Not allowed"), false)
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
})

await app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "HOTPOT API",
      description: "API REST HOTPOT",
      version: "1.0.0",
    },
    servers: [{ url: "http://localhost:3000" }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
});

await app.register(fastifySwaggerUi, {
  routePrefix: "/docs",
});

app.register(homeRoutes);
app.register(addressRoutes, { prefix: "/address" });
app.register(commentRoutes, { prefix: "/comment" });
app.register(eventRoutes, { prefix: "/event" });
app.register(eventTicketRoutes, { prefix: "/eventticket" });
app.register(interestRoutes, { prefix: "/interest" });
app.register(joinRequestRoutes, { prefix: "/joinrequest" });
app.register(messageRoutes, { prefix: "/message" });
app.register(notificationRoutes, { prefix: "/notification" });
app.register(realTimeLocationRoutes, { prefix: "/realtimelocation" });
app.register(userRoutes, { prefix: "/user" });
app.register(authRoutes, { prefix: "/auth" });

const PUBLIC_ROUTES = ["/auth/login", "/docs", "/docs/"];

app.addHook("onRequest", async (request, reply) => {
  if (!request.url) return reply.code(400).send({ error: "Bad Request" });
  
  const url = request.url!.split("?")[0] ?? request.url!;
  
  // Permite rotas públicas, docs e a rota POST de criação de usuário
  if (
    PUBLIC_ROUTES.includes(url) || 
    url.startsWith("/docs") || 
    (url === "/user" && request.method === "POST") // <-- Libera o cadastro
  ) {
    return;
  }
  
  await authMiddleware(request, reply);
});

const start = async () => {
  try {
    // Inicia o servidor na porta 3000
    await app.listen({ port: 3000 });
  } catch (err) {
    //registra no log caso erro ao iniciar
    app.log.error(err);
    process.exit(1);
  }
};
start();
