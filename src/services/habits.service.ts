import { randomUUID } from "node:crypto";
import type { CreateHabitInput, Habit, UpdateHabitInput } from "../types/habit.js";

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

export function getHabitById(id: string): Habit | undefined {
  return habits.find((habit) => habit.id === id);
}

export function updateHabit(id: string, input: UpdateHabitInput): Habit | undefined {
  const habit = getHabitById(id);
  if (!habit) return undefined;

  Object.assign(habit, input);
  return habit;
}

export function deleteHabit(id: string): boolean {
  const index = habits.findIndex((habit) => habit.id === id);
  if (index === -1) return false;

  habits.splice(index, 1);
  return true;
}