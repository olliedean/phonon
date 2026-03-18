import fastify from "fastify";

const loggerOptions = {
  transport: {
    target: "pino-pretty",
    options: {
      colorize: true,
      translateTime: "HH:MM:ss.l",
      ignore: "pid,hostname"
    }
  }
};

const server = fastify({ logger: loggerOptions });

server.get("/v1/stats", async (request, reply) => {
  return {
    uptime: process.uptime() * 1000,
    memoryUsage: process.memoryUsage().rss,
    cpuUsage: process.cpuUsage().user / 1000,
    players: 0,
  };
});

server.listen({ port: 3000 }, (err, address) => {  if (err) {
    server.log.error(err);
    process.exit(1);
  }
  server.log.info(`Server listening at ${address}`);
});