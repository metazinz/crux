import { z } from "zod";
import { Id, Timestamp, DisciplineGrade, Availability } from "./common.js";
import {
  Discipline,
  Goal,
  Certification,
  Gear,
  OutdoorExperience,
} from "./enums.js";

/**
 * The rich climber profile — the structured version of gym small-talk.
 * This is the data other climbers search and match on.
 */
export const Climber = z.object({
  id: Id,
  displayName: z.string().min(1).max(80),
  bio: z.string().max(500).optional(),
  avatarUrl: z.string().url().optional(),

  /** Grades per discipline (e.g. V4–V6 bouldering, 6c+ top-rope). */
  grades: z.array(DisciplineGrade).default([]),
  /** Styles the climber does. */
  disciplines: z.array(Discipline).default([]),
  /** What they're usually after. */
  goals: z.array(Goal).default([]),

  gear: z.array(Gear).default([]),
  certifications: z.array(Certification).default([]),
  outdoorExperience: OutdoorExperience.default("none"),

  /** Home gym + other gyms they frequent. */
  homeGymId: Id.optional(),
  gymIds: z.array(Id).default([]),
  /** How far they'll travel for a session, in km. */
  travelRadiusKm: z.number().min(0).max(500).default(15),

  availability: z.array(Availability).default([]),

  createdAt: Timestamp,
  updatedAt: Timestamp,
});
export type Climber = z.infer<typeof Climber>;

/** Fields a climber supplies when creating / editing their profile. */
export const UpsertClimberInput = Climber.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).partial({
  disciplines: true,
  goals: true,
  gear: true,
  certifications: true,
  grades: true,
  gymIds: true,
  availability: true,
  travelRadiusKm: true,
  outdoorExperience: true,
});
export type UpsertClimberInput = z.infer<typeof UpsertClimberInput>;
