import { z } from 'zod'

const SelectOptionSchema = z.object({
  id: z.string(),
  label: z.string().min(1, 'Название опции обязательно'),
  value: z.string().min(1, 'Значение опции обязательно'),
})

export const ElementSettingsFormSchema = z.object({
  label: z.string().min(1, 'Поле "Название" обязательно'),
  placeholder: z.string().optional(),
  description: z.string().optional(),
  options: z.array(SelectOptionSchema).optional(),
  validation: z
    .object({
      required: z.boolean().optional(),
      minLength: z.preprocess(
        (v) => (v === '' || v == null ? undefined : Number(v)),
        z.number().int().nonnegative().optional(),
      ),
      maxLength: z.preprocess(
        (v) => (v === '' || v == null ? undefined : Number(v)),
        z.number().int().positive().optional(),
      ),
      customMessage: z.string().optional(),
    })
    .optional(),
})

export type ElementSettingsFormValues = {
  label: string
  placeholder?: string
  description?: string
  options?: Array<{ id: string; label: string; value: string }>
  validation?: {
    required?: boolean
    minLength?: number
    maxLength?: number
    customMessage?: string
  }
}
