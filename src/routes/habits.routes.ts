import { Router } from "express";
import { createHabit, getHabits } from "../controllers/habits.controller.js";

export const habitsRouter = Router();

habitsRouter.get("/", getHabits);
habitsRouter.post("/", createHabit);