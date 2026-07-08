// Базовые типы, переиспользуемые во всём проекте
export type ID = string;

export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'email'
  | 'phone'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'date'
  | 'file'
  | 'rating'
  | 'heading'
  | 'paragraph'
  | 'divider';

export type AppMode = 'admin' | 'preview';
