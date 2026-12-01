import type { Request, Response } from "express";
import * as habitsService from "../services/habits.service.js";
import { HttpError } from "../errors/http-error.js";

// Возвращает список всех привычек
export function getHabits(_req: Request, res: Response) {
  res.status(200).json(habitsService.getAllHabits());
}

// Создаёт привычку и возвращает её
export function createHabit(req: Request, res: Response) {
  const habit = habitsService.createHabit(req.body);
  res.status(201).json(habit);
}

// Возвращает привычку по ID или ошибку 404, если она не найдена
export function getHabit(req: Request<{ id: string }>, res: Response) {
  const habit = habitsService.getHabitById(req.params.id);
  if (!habit) throw new HttpError(404, "Habit not found");
  res.status(200).json(habit);
}

// Обновляет привычку по ID или возвращает ошибку 404, если она не найдена
export function updateHabit(req: Request<{ id: string }>, res: Response) {
  const habit = habitsService.updateHabit(req.params.id, req.body);
  if (!habit) throw new HttpError(404, "Habit not found");
  res.status(200).json(habit);
}

// Удаляет привычку по ID или возвращает ошибку 404, если она не найдена
export function deleteHabit(req: Request<{ id: string }>, res: Response) {
  const deleted = habitsService.deleteHabit(req.params.id);
  if (!deleted) throw new HttpError(404, "Habit not found");
  res.status(204).send();
}
