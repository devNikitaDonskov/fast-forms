import { z } from 'zod'

// ─── Правила валидации ────────────────────────────────────────────────────────

export const ValidationRulesSchema = z.object({
  required: z.boolean().optional(),
  minLength: z.number().int().nonnegative().optional(),
  maxLength: z.number().int().positive().optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  pattern: z.string().optional(), // RegExp строка
  customMessage: z.string().optional(),
})

export type ValidationRules = z.infer<typeof ValidationRulesSchema>

// ─── Опции для полей с выбором ────────────────────────────────────────────────

export const SelectOptionSchema = z.object({
  id: z.string(),
  label: z.string(),
  value: z.string(),
})

export type SelectOption = z.infer<typeof SelectOptionSchema>

// ─── Базовые поля (общие для всех типов элементов) ───────────────────────────

export const BaseFormElementSchema = z.object({
  id: z.string(),
  type: z.enum([
    'text',
    'textarea',
    'number',
    'email',
    'phone',
    'select',
    'radio',
    'checkbox',
    'date',
    'file',
    'rating',
    'heading',
    'paragraph',
    'divider',
  ]),
  label: z.string(),
  placeholder: z.string().optional(),
  description: z.string().optional(),
  order: z.number().int().nonnegative(),
  validation: ValidationRulesSchema.optional(),
})

// ─── Дискриминированные типы элементов ───────────────────────────────────────

export const TextElementSchema = BaseFormElementSchema.extend({
  type: z.literal('text'),
  defaultValue: z.string().optional(),
})

export const TextareaElementSchema = BaseFormElementSchema.extend({
  type: z.literal('textarea'),
  rows: z.number().int().positive().default(4),
  defaultValue: z.string().optional(),
})

export const NumberElementSchema = BaseFormElementSchema.extend({
  type: z.literal('number'),
  defaultValue: z.number().optional(),
})

export const EmailElementSchema = BaseFormElementSchema.extend({
  type: z.literal('email'),
  defaultValue: z.string().email().optional(),
})

export const PhoneElementSchema = BaseFormElementSchema.extend({
  type: z.literal('phone'),
  defaultValue: z.string().optional(),
})

export const SelectElementSchema = BaseFormElementSchema.extend({
  type: z.literal('select'),
  options: z.array(SelectOptionSchema).min(1),
  defaultValue: z.string().optional(),
  multiple: z.boolean().default(false),
})

export const RadioElementSchema = BaseFormElementSchema.extend({
  type: z.literal('radio'),
  options: z.array(SelectOptionSchema).min(1),
  defaultValue: z.string().optional(),
})

export const CheckboxElementSchema = BaseFormElementSchema.extend({
  type: z.literal('checkbox'),
  options: z.array(SelectOptionSchema).min(1),
  defaultValue: z.array(z.string()).default([]),
})

export const DateElementSchema = BaseFormElementSchema.extend({
  type: z.literal('date'),
  defaultValue: z.string().optional(), // ISO date string
})

export const FileElementSchema = BaseFormElementSchema.extend({
  type: z.literal('file'),
  accept: z.string().optional(), // e.g. "image/*,.pdf"
  maxSizeMb: z.number().positive().optional(),
  multiple: z.boolean().default(false),
})

export const RatingElementSchema = BaseFormElementSchema.extend({
  type: z.literal('rating'),
  maxRating: z.number().int().min(3).max(10).default(5),
  defaultValue: z.number().optional(),
})

export const HeadingElementSchema = BaseFormElementSchema.extend({
  type: z.literal('heading'),
  level: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(2),
})

export const ParagraphElementSchema = BaseFormElementSchema.extend({
  type: z.literal('paragraph'),
  content: z.string(),
})

export const DividerElementSchema = BaseFormElementSchema.extend({
  type: z.literal('divider'),
})

// ─── Объединённый дискриминированный union ────────────────────────────────────

export const FormElementSchema = z.discriminatedUnion('type', [
  TextElementSchema,
  TextareaElementSchema,
  NumberElementSchema,
  EmailElementSchema,
  PhoneElementSchema,
  SelectElementSchema,
  RadioElementSchema,
  CheckboxElementSchema,
  DateElementSchema,
  FileElementSchema,
  RatingElementSchema,
  HeadingElementSchema,
  ParagraphElementSchema,
  DividerElementSchema,
])

export type FormElement = z.infer<typeof FormElementSchema>

// ─── Удобные алиасы конкретных типов ─────────────────────────────────────────

export type TextElement = z.infer<typeof TextElementSchema>
export type TextareaElement = z.infer<typeof TextareaElementSchema>
export type SelectElement = z.infer<typeof SelectElementSchema>
export type RadioElement = z.infer<typeof RadioElementSchema>
export type CheckboxElement = z.infer<typeof CheckboxElementSchema>
export type RatingElement = z.infer<typeof RatingElementSchema>
export type HeadingElement = z.infer<typeof HeadingElementSchema>
export type ParagraphElement = z.infer<typeof ParagraphElementSchema>
