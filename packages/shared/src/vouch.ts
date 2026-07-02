import { z } from "zod";
import { Id, Timestamp } from "./common.js";
import { VouchTag } from "./enums.js";

/**
 * A peer vouch left after climbing together — the community trust layer.
 * e.g. "safe belayer", "climbed top-rope together", plus a short comment.
 */
export const Vouch = z.object({
  id: Id,
  /** Climber being vouched for. */
  subjectId: Id,
  /** Climber leaving the vouch. */
  authorId: Id,
  /** The session they climbed together (provenance for the vouch). */
  sessionId: Id.optional(),
  tags: z.array(VouchTag).min(1),
  comment: z.string().max(300).optional(),
  createdAt: Timestamp,
});
export type Vouch = z.infer<typeof Vouch>;

export const CreateVouchInput = Vouch.omit({
  id: true,
  authorId: true,
  createdAt: true,
});
export type CreateVouchInput = z.infer<typeof CreateVouchInput>;
