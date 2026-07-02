import { randomUUID } from "node:crypto";
import type {
  Gym,
  Climber,
  Session,
  Interest,
  Vouch,
  CreateSessionInput,
  CreateInterestInput,
} from "@crux/shared";

/**
 * Minimal in-memory store so the API boots and serves the core loops without a
 * database. Swap this for a Postgres/PostGIS-backed repository (see
 * db/schema.sql) as the real data layer lands — the route handlers depend only
 * on this interface.
 */
export interface Store {
  listGyms(): Gym[];
  getClimber(id: string): Climber | undefined;
  /** The seeded sample climber, used as the "current user" until auth lands. */
  defaultClimberId(): string;
  listSessions(): Session[];
  getSession(id: string): Session | undefined;
  createSession(hostId: string, input: CreateSessionInput): Session;
  createInterest(climberId: string, input: CreateInterestInput): Interest;
  listInterestsForSession(sessionId: string): Interest[];
}

const now = () => new Date().toISOString();

export function createMemoryStore(): Store {
  const gyms = new Map<string, Gym>();
  const climbers = new Map<string, Climber>();
  const sessions = new Map<string, Session>();
  const interests = new Map<string, Interest>();
  const _vouches = new Map<string, Vouch>();

  // Seed a gym + climber so the discover feed isn't empty on first boot.
  const gymId = randomUUID();
  gyms.set(gymId, {
    id: gymId,
    name: "The Castle Climbing Centre",
    city: "London",
    country: "GB",
    location: { lng: -0.0731, lat: 51.5726 },
    disciplines: ["bouldering", "top_rope", "lead"],
    createdAt: now(),
  });

  const climberId = randomUUID();
  climbers.set(climberId, {
    id: climberId,
    displayName: "Sample Climber",
    grades: [
      {
        discipline: "bouldering",
        comfortable: { scale: "v_scale", value: "V4" },
        projecting: { scale: "v_scale", value: "V6" },
      },
    ],
    disciplines: ["bouldering", "lead"],
    goals: ["project", "social"],
    gear: ["shoes", "harness", "belay_device"],
    certifications: ["belay_lead"],
    outdoorExperience: "some",
    homeGymId: gymId,
    gymIds: [gymId],
    travelRadiusKm: 15,
    availability: [{ weekday: 3, from: "18:00", to: "21:00" }],
    createdAt: now(),
    updatedAt: now(),
  });

  return {
    listGyms: () => [...gyms.values()],
    getClimber: (id) => climbers.get(id),
    defaultClimberId: () => climberId,
    listSessions: () =>
      [...sessions.values()].sort((a, b) =>
        a.startsAt.localeCompare(b.startsAt),
      ),
    getSession: (id) => sessions.get(id),
    createSession: (hostId, input) => {
      const session: Session = {
        ...input,
        id: randomUUID(),
        hostId,
        status: "open",
        createdAt: now(),
        updatedAt: now(),
      };
      sessions.set(session.id, session);
      return session;
    },
    createInterest: (climberId, input) => {
      const interest: Interest = {
        id: randomUUID(),
        sessionId: input.sessionId,
        climberId,
        status: "pending",
        message: input.message,
        createdAt: now(),
        updatedAt: now(),
      };
      interests.set(interest.id, interest);
      return interest;
    },
    listInterestsForSession: (sessionId) =>
      [...interests.values()].filter((i) => i.sessionId === sessionId),
  };
}
