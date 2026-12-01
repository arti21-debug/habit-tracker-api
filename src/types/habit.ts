// Основная структура привычки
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
