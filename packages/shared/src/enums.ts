import { z } from "zod";

/**
 * Core climbing vocabulary. These enums encode the "gym small-talk" factors
 * climbers use to vet partners (see the Crux proposal, §The Problem).
 */

/** Discipline / style of climbing. */
export const Discipline = z.enum([
  "bouldering",
  "top_rope",
  "lead",
  "trad",
]);
export type Discipline = z.infer<typeof Discipline>;

/** What a climber wants out of a session. */
export const Goal = z.enum([
  "project", // work a hard route/problem at your limit
  "train", // volume / fitness / systematic training
  "learn", // climb with someone stronger to learn from
  "teach", // coach / belay newer climbers
  "social", // just share the wall
]);
export type Goal = z.infer<typeof Goal>;

/** Who the host is after for a posted session. */
export const PartnerPreference = z.enum([
  "similar", // around my level
  "stronger", // stronger, to learn from
  "newer", // newer, to teach
  "any",
]);
export type PartnerPreference = z.infer<typeof PartnerPreference>;

/**
 * Grade scales. Bouldering uses the V-scale; roped climbing uses French sport
 * grades. We store the scale alongside the grade so the two never get mixed.
 */
export const GradeScale = z.enum(["v_scale", "french"]);
export type GradeScale = z.infer<typeof GradeScale>;

/** Certifications relevant to partner safety. */
export const Certification = z.enum([
  "belay_top_rope",
  "belay_lead",
  "lead_climb",
  "self_rescue",
  "outdoor_trad",
]);
export type Certification = z.infer<typeof Certification>;

/** Gear a climber owns and can bring. */
export const Gear = z.enum([
  "shoes",
  "harness",
  "belay_device",
  "rope",
  "quickdraws",
  "crash_pad",
  "trad_rack",
  "helmet",
]);
export type Gear = z.infer<typeof Gear>;

/** Outdoor experience level, coarse-grained on purpose. */
export const OutdoorExperience = z.enum([
  "none",
  "some",
  "experienced",
  "expert",
]);
export type OutdoorExperience = z.infer<typeof OutdoorExperience>;

/** Audience a session is shared with. */
export const Audience = z.enum([
  "crew", // your climbing crew
  "gym", // a gym group
  "public", // shareable link, visible without an account
]);
export type Audience = z.infer<typeof Audience>;

/** Lifecycle of a posted session. */
export const SessionStatus = z.enum([
  "open",
  "full",
  "cancelled",
  "completed",
]);
export type SessionStatus = z.infer<typeof SessionStatus>;

/** Lifecycle of a climber's interest in a session. */
export const InterestStatus = z.enum([
  "pending",
  "accepted",
  "declined",
  "withdrawn",
]);
export type InterestStatus = z.infer<typeof InterestStatus>;

/** Peer-verification tags climbers can vouch for after climbing together. */
export const VouchTag = z.enum([
  "safe_belayer",
  "climbed_top_rope",
  "climbed_lead",
  "good_teacher",
  "reliable", // showed up
  "great_energy",
]);
export type VouchTag = z.infer<typeof VouchTag>;
