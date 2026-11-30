import { Router } from "express";
import {
  createHabit,
  getHabit,
  getHabits,
  updateHabit,
  deleteHabit,
} from "../controllers/habits.controller.js";

export const habitsRouter = Router();

habitsRouter.get("/", getHabits);
habitsRouter.post("/", createHabit);
habitsRouter.get("/:id", getHabit);
habitsRouter.patch("/:id", updateHabit);
habitsRouter.delete("/:id", deleteHabit);