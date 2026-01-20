const fastify = require("fastify")({ logger: true });
const cors = require("@fastify/cors");
require("dotenv").config();

fastify.register(cors, { origin: "*" });

fastify.register(require("./jobs"));
fastify.register(require("./resume"));
fastify.register(require("./ai"));
fastify.register(require("./application"));

fastify.get("/", async () => {
  return { status: "Backend running" };
});

fastify.listen({ port: 5000 }, () => {
  console.log("Backend running on http://localhost:5000");
});
