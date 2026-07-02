import { z } from "zod";
import { Id, Timestamp, GradeRange } from "./common.js";
import {
  Discipline,
  Goal,
  PartnerPreference,
  Audience,
  SessionStatus,
} from "./enums.js";

/**
 * A posted session — "I want to do some lead climbing tonight, I need 1–2
 * people around my level." One action that replaces messaging five chats.
 */
export const Session = z.object({
  id: Id,
  hostId: Id,
  gymId: Id,

  discipline: Discipline,
  /** When the session happens. "Tonight" is just a near-term startsAt. */
  startsAt: Timestamp,
  /** Optional end; open-ended if omitted. */
  endsAt: Timestamp.optional(),

  gradeRange: GradeRange.optional(),
  goal: Goal.optional(),
  /** Who the host is after. */
  lookingFor: PartnerPreference.default("any"),
  /** Total spots the host wants to fill (excludes the host). */
  partySize: z.number().int().min(1).max(20).default(1),

  note: z.string().max(500).optional(),

  audience: Audience,
  status: SessionStatus.default("open"),

  createdAt: Timestamp,
  updatedAt: Timestamp,
});
export type Session = z.infer<typeof Session>;

export const CreateSessionInput = Session.omit({
  id: true,
  hostId: true,
  status: true,
  createdAt: true,
  updatedAt: true,
});
export type CreateSessionInput = z.infer<typeof CreateSessionInput>;

/** Filters for the discover feed. */
export const SessionFilter = z.object({
  gymId: Id.optional(),
  discipline: Discipline.optional(),
  goal: Goal.optional(),
  /** Only sessions starting after this time (defaults to now on the server). */
  after: Timestamp.optional(),
  /** Proximity search anchor + radius. */
  nearLng: z.number().min(-180).max(180).optional(),
  nearLat: z.number().min(-90).max(90).optional(),
  radiusKm: z.number().min(0).max(500).optional(),
  cursor: z.string().optional(),
  limit: z.number().int().min(1).max(50).default(20),
});
export type SessionFilter = z.infer<typeof SessionFilter>;
