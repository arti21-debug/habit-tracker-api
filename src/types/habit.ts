export interface Habit {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  category: string;
  frequency: string;
  days: number[];
  isArchived: boolean;
  createdAt: string;
}

export type CreateHabitInput = Omit<Habit, "id" | "isArchived" | "createdAt">;

export type UpdateHabitInput = Partial<CreateHabitInput> & {
  isArchived?: boolean;
}