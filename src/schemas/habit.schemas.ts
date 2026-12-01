import { z } from "zod";

export const createHabitSchema = z.strictObject({
  name: z.string().trim().min(1).max(60),
  description: z.string().max(500),
  icon: z.string().min(1).max(16),
  color: z.string().max(32),
  category: z.string().min(1).max(40),
  frequency: z.string().min(1).max(40),
  days: z.array(z.number().int().min(1).max(7)).max(7),
});

export const updateHabitSchema = createHabitSchema.partial().extend({
  isArchived: z.boolean().optional(),
});

export const habitIdParamsSchema = z.object({ id: z.uuid() });

export type CreateHabitInput = z.infer<typeof createHabitSchema>;
export type UpdateHabitInput = z.infer<typeof updateHabitSchema>;
