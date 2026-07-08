import { z } from 'zod'
import { FormElementSchema } from '../../form-element/model/schema'

// ─── Настройки формы ──────────────────────────────────────────────────────────

export const FormSettingsSchema = z.object({
  submitButtonLabel: z.string().default('Отправить'),
  successMessage: z.string().default('Спасибо! Ваш ответ принят.'),
  allowMultipleSubmissions: z.boolean().default(false),
  showProgressBar: z.boolean().default(false),
  theme: z.enum(['light', 'dark', 'system']).default('light'),
})

export type FormSettings = z.infer<typeof FormSettingsSchema>

// TODO: переложить в схему
export const PALETTE_PLACEHOLDER_ID = 'palette-placeholder-temp-id'

// ─── Корневая схема формы ─────────────────────────────────────────────────────

export const FormSchemaSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Название формы обязательно'),
  description: z.string().optional(),
  elements: z.array(FormElementSchema),
  settings: FormSettingsSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  version: z.number().int().positive().default(1),
})

export type FormSchema = z.infer<typeof FormSchemaSchema>

// ─── Дефолтная пустая форма ───────────────────────────────────────────────────

export function createEmptyFormSchema(): FormSchema {
  const now = new Date().toISOString()
  return {
    id: `form_${Math.random().toString(36).slice(2, 9)}`,
    title: 'Новая форма',
    description: '',
    elements: [],
    settings: {
      submitButtonLabel: 'Отправить',
      successMessage: 'Спасибо! Ваш ответ принят.',
      allowMultipleSubmissions: false,
      showProgressBar: false,
      theme: 'light',
    },
    createdAt: now,
    updatedAt: now,
    version: 1,
  }
}
