import { z } from "zod";
import { Id, Timestamp } from "./common.js";
import { InterestStatus } from "./enums.js";

/**
 * A climber tapping "I'm interested" on a session. The host then fills spots by
 * accepting interests — no double-booking, no chat juggling.
 */
export const Interest = z.object({
  id: Id,
  sessionId: Id,
  climberId: Id,
  status: InterestStatus.default("pending"),
  message: z.string().max(300).optional(),
  createdAt: Timestamp,
  updatedAt: Timestamp,
});
export type Interest = z.infer<typeof Interest>;

export const CreateInterestInput = z.object({
  sessionId: Id,
  message: z.string().max(300).optional(),
});
export type CreateInterestInput = z.infer<typeof CreateInterestInput>;
