import type { Request, Response } from "express";
import * as habitsService from "../services/habits.service.js";

export function getHabits(_req: Request, res: Response) {
  res.status(200).json(habitsService.getAllHabits());
}

export function createHabit(req: Request, res: Response) {
  const habit = habitsService.createHabit(req.body);
  res.status(201).json(habit);
}