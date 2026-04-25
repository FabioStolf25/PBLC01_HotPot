import Fastify from 'fastify'
import cors from '@fastify/cors';
import fastifySwagger from '@fastify/swagger'
import fastifySwaggerUi from '@fastify/swagger-ui'

const app = Fastify({ logger: true })
await app.register(cors, {
  origin: "*",
  methods: "*"
});

await app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'HOTPOT API',
      description: 'API REST HOTPOT',
      version: '1.0.0',
    },
    servers: [{ url: 'http://localhost:3000' }],
  },})

await app.register(fastifySwaggerUi, {
  routePrefix: '/docs',
})


const start = async () => {
  try {// Inicia o servidor na porta 3000
    await app.listen({ port: 3000 })
  } catch (err) {
    //registra no log caso erro ao iniciar
    app.log.error(err)
    process.exit(1)
  }
}
start()