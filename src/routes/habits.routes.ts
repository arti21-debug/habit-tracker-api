import { Router } from "express";
import {
  createHabit,
  getHabit,
  getHabits,
  updateHabit,
  deleteHabit,
} from "../controllers/habits.controller.js";
import { validateBody, validateParams } from "../middleware/validate.js";
import {
  createHabitSchema,
  habitIdParamsSchema,
  updateHabitSchema,
} from "../schemas/habit.schemas.js";

// Создаёт маршрутизатор для работы с привычками
export const habitsRouter = Router();

habitsRouter.get("/", getHabits);
habitsRouter.post("/", validateBody(createHabitSchema), createHabit);
habitsRouter.get("/:id", validateParams(habitIdParamsSchema), getHabit);
habitsRouter.patch(
  "/:id",
  validateParams(habitIdParamsSchema),
  validateBody(updateHabitSchema),
  updateHabit,
);
habitsRouter.delete("/:id", validateParams(habitIdParamsSchema), deleteHabit);
