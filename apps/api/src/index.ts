import Fastify from "fastify";
import cors from "@fastify/cors";
import {
  CreateSessionInput,
  CreateInterestInput,
  SessionFilter,
} from "@crux/shared";
import { config } from "./config.js";
import { createMemoryStore } from "./store.js";

const app = Fastify({ logger: true });
const store = createMemoryStore();

await app.register(cors, { origin: config.corsOrigin });

/**
 * Placeholder auth: until real accounts land, the "current climber" comes from
 * an x-climber-id header, falling back to the seeded sample climber.
 */
function currentClimberId(headerValue: unknown): string {
  if (typeof headerValue === "string" && headerValue.length > 0) {
    return headerValue;
  }
  return store.defaultClimberId();
}

app.get("/health", async () => ({
  status: "ok",
  service: "crux-api",
  storage: config.databaseUrl ? "postgres" : "memory",
  time: new Date().toISOString(),
}));

app.get("/gyms", async () => ({ items: store.listGyms() }));

// Discover feed. Filters are validated but the in-memory store returns all
// open sessions for now; the Postgres layer will apply geo + grade filtering.
app.get("/sessions", async (req) => {
  SessionFilter.partial().parse(req.query ?? {});
  return { items: store.listSessions(), nextCursor: null };
});

app.get("/sessions/:id", async (req, reply) => {
  const { id } = req.params as { id: string };
  const session = store.getSession(id);
  if (!session) return reply.code(404).send({ error: "session_not_found" });
  return session;
});

app.post("/sessions", async (req, reply) => {
  const parsed = CreateSessionInput.safeParse(req.body);
  if (!parsed.success) {
    return reply.code(400).send({ error: "invalid_body", issues: parsed.error.issues });
  }
  const hostId = currentClimberId(req.headers["x-climber-id"]);
  return reply.code(201).send(store.createSession(hostId, parsed.data));
});

app.post("/interests", async (req, reply) => {
  const parsed = CreateInterestInput.safeParse(req.body);
  if (!parsed.success) {
    return reply.code(400).send({ error: "invalid_body", issues: parsed.error.issues });
  }
  const climberId = currentClimberId(req.headers["x-climber-id"]);
  return reply.code(201).send(store.createInterest(climberId, parsed.data));
});

app.get("/sessions/:id/interests", async (req) => {
  const { id } = req.params as { id: string };
  return { items: store.listInterestsForSession(id) };
});

app
  .listen({ port: config.port, host: config.host })
  .then((address) => app.log.info(`Crux API listening at ${address}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
