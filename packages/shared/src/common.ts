import { z } from "zod";
import { Discipline, GradeScale } from "./enums.js";

/** Branded id helpers keep entity ids from being swapped for one another. */
export const Id = z.string().uuid();
export type Id = z.infer<typeof Id>;

/** ISO-8601 timestamp string. */
export const Timestamp = z.string().datetime({ offset: true });
export type Timestamp = z.infer<typeof Timestamp>;

/**
 * A geographic point. Longitude first to match GeoJSON / PostGIS convention
 * (ST_MakePoint(lng, lat)).
 */
export const GeoPoint = z.object({
  lng: z.number().min(-180).max(180),
  lat: z.number().min(-90).max(90),
});
export type GeoPoint = z.infer<typeof GeoPoint>;

/**
 * A single grade value tied to its scale, e.g. { scale: "v_scale", value: "V5" }
 * or { scale: "french", value: "6c+" }.
 */
export const Grade = z.object({
  scale: GradeScale,
  value: z.string().min(1).max(8),
});
export type Grade = z.infer<typeof Grade>;

/** A climber's grade for a given discipline, split into "flash" and "project". */
export const DisciplineGrade = z.object({
  discipline: Discipline,
  /** Grade you reliably send / flash. */
  comfortable: Grade,
  /** Hardest grade you're currently projecting (optional). */
  projecting: Grade.optional(),
});
export type DisciplineGrade = z.infer<typeof DisciplineGrade>;

/** A grade range on a session, e.g. "V3–V6". Both ends share one scale. */
export const GradeRange = z.object({
  scale: GradeScale,
  min: z.string().min(1).max(8),
  max: z.string().min(1).max(8),
});
export type GradeRange = z.infer<typeof GradeRange>;

/** Day-of-week availability, 0 = Sunday. */
export const Availability = z.object({
  weekday: z.number().int().min(0).max(6),
  /** Local time window, "HH:MM" 24h. */
  from: z.string().regex(/^\d{2}:\d{2}$/),
  to: z.string().regex(/^\d{2}:\d{2}$/),
});
export type Availability = z.infer<typeof Availability>;

/** Standard paginated list envelope. */
export const pageOf = <T extends z.ZodTypeAny>(item: T) =>
  z.object({
    items: z.array(item),
    nextCursor: z.string().nullable(),
  });
