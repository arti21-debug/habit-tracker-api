import { Router } from "express";
import {
  createHabit,
  getHabit,
  getHabits,
  updateHabit,
  deleteHabit,
} from "../controllers/habits.controller.js";
import { validateBody } from "../middleware/validate.js";
import { createHabitSchema, updateHabitSchema } from "../schemas/habit.schemas.js";

// Создаёт маршрутизатор для работы с привычками
export const habitsRouter = Router();

habitsRouter.get("/", getHabits);
habitsRouter.post("/", validateBody(createHabitSchema), createHabit);
habitsRouter.get("/:id", getHabit);
habitsRouter.patch("/:id", validateBody(updateHabitSchema), updateHabit);
habitsRouter.delete("/:id", deleteHabit);