import type { Request, Response } from "express";
import * as habitsService from "../services/habits.service.js";

export function getHabits(_req: Request, res: Response) {
  res.status(200).json(habitsService.getAllHabits());
}

export function createHabit(req: Request, res: Response) {
  const habit = habitsService.createHabit(req.body);
  res.status(201).json(habit);
}

export function getHabit(req: Request<{ id: string }>, res: Response) {
  const habit = habitsService.getHabitById(req.params.id);
  if (!habit) {
    res.status(404).json({ message: "Habit not found" });
    return;
  }
  res.status(200).json(habit);
}

export function updateHabit(req: Request<{ id: string }>, res: Response) {
  const habit = habitsService.updateHabit(req.params.id, req.body);
  if (!habit) {
    res.status(404).json({ message: "Habit not found" });
    return;
  }
  res.status(200).json(habit);
}

export function deleteHabit(req: Request<{ id: string }>, res: Response) {
  const deleted = habitsService.deleteHabit(req.params.id);
  if (!deleted) {
    res.status(404).json({ message: "Habit not found" });
    return;
  }
  res.status(204).send();
}