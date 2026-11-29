import { randomUUID } from "node:crypto";
import type { CreateHabitInput, Habit } from "../types/habit.js";

const habits: Habit[] = [];

export function getAllHabits(): Habit[] {
  return habits;
}

export function createHabit(input: CreateHabitInput): Habit {
  const habit: Habit = {
    ...input,
    id: randomUUID(),
    isArchived: false,
    createdAt: new Date().toISOString(),
  };
  habits.push(habit);
  return habit;
}