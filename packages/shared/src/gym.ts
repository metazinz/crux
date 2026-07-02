import { z } from "zod";
import { Id, GeoPoint, Timestamp } from "./common.js";
import { Discipline } from "./enums.js";

/** A climbing gym. Location powers proximity + travel-radius matching (PostGIS). */
export const Gym = z.object({
  id: Id,
  name: z.string().min(1).max(120),
  city: z.string().max(120).optional(),
  country: z.string().max(120).optional(),
  location: GeoPoint,
  disciplines: z.array(Discipline).default([]),
  createdAt: Timestamp,
});
export type Gym = z.infer<typeof Gym>;

export const CreateGymInput = Gym.omit({
  id: true,
  createdAt: true,
});
export type CreateGymInput = z.infer<typeof CreateGymInput>;
