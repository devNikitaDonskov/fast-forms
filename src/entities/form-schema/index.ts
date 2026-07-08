// Публичное API сущности form-schema

export type { FormSchema, FormSettings } from './model/schema'
export {
  FormSchemaSchema,
  FormSettingsSchema,
  createEmptyFormSchema,
  PALETTE_PLACEHOLDER_ID,
} from './model/schema'
export { useFormStore } from './model/store'
