import { ID } from '../types';

/** Генерирует уникальный ID для элемента формы */
export function generateId(): ID {
  return `el_${Math.random().toString(36).slice(2, 9)}_${Date.now()}`;
}

/** Глубокое клонирование объекта (без циклических ссылок) */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/** Перемещение элемента в массиве (для drag-and-drop) */
export function arrayMove<T>(arr: T[], from: number, to: number): T[] {
  const result = [...arr];
  const [removed] = result.splice(from, 1);
  result.splice(to, 0, removed);
  return result;
}
