import { randomUUID } from "node:crypto";
import type { Habit } from "../types/habit.js";
import type {
  CreateHabitInput,
  UpdateHabitInput,
} from "../schemas/habit.schemas.js";

// Временное хранилище привычек в памяти приложения
const habits: Habit[] = [];

// Возвращает список всех привычек
export function getAllHabits(): Habit[] {
  return habits;
}

// Создаёт новую привычку и добавляет её в хранилище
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

// Находит привычку по ID или возвращает undefined, если она не найдена
export function getHabitById(id: string): Habit | undefined {
  return habits.find((habit) => habit.id === id);
}

// Обновляет существующую привычку и возвращает её или undefined, если она не найдена
export function updateHabit(
  id: string,
  input: UpdateHabitInput,
): Habit | undefined {
  const habit = getHabitById(id);
  if (!habit) return undefined;

  Object.assign(habit, input);
  return habit;
}

// Удаляет привычку по ID и возвращает результат операции
export function deleteHabit(id: string): boolean {
  const index = habits.findIndex((habit) => habit.id === id);
  if (index === -1) return false;

  habits.splice(index, 1);
  return true;
}
