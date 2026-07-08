import { FormSchema, FormSchemaSchema } from '../../../entities/form-schema'

// ─── Экспорт ──────────────────────────────────────────────────────────────────

/**
 * Скачивает схему формы как .json файл.
 * Только браузерная среда.
 */
export function exportSchemaToJson(schema: FormSchema, filename?: string): void {
  const json = JSON.stringify(schema, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = filename ?? `${schema.title.replace(/\s+/g, '_')}_${Date.now()}.json`
  link.click()

  URL.revokeObjectURL(url)
}

/**
 * Возвращает JSON-строку схемы (для буфера обмена и превью).
 */
export function serializeSchema(schema: FormSchema): string {
  return JSON.stringify(schema, null, 2)
}

// ─── Импорт ───────────────────────────────────────────────────────────────────

export interface ImportResult {
  success: true
  schema: FormSchema
}

export interface ImportError {
  success: false
  error: string
}

/**
 * Парсит и валидирует JSON-файл через Zod.
 * Возвращает дискриминированный union успех/ошибка.
 */
export async function importSchemaFromFile(file: File): Promise<ImportResult | ImportError> {
  if (!file.name.endsWith('.json')) {
    return { success: false, error: 'Файл должен иметь расширение .json' }
  }

  try {
    const text = await file.text()
    const raw: unknown = JSON.parse(text)
    const parsed = FormSchemaSchema.safeParse(raw)

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]
      return {
        success: false,
        error: `Некорректная схема: ${firstError.path.join('.')} — ${firstError.message}`,
      }
    }

    return { success: true, schema: parsed.data }
  } catch {
    return { success: false, error: 'Не удалось прочитать файл. Проверьте формат JSON.' }
  }
}

/**
 * Парсит и валидирует JSON из строки (для вставки из буфера обмена).
 */
export function importSchemaFromString(jsonString: string): ImportResult | ImportError {
  try {
    const raw: unknown = JSON.parse(jsonString)
    const parsed = FormSchemaSchema.safeParse(raw)

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]
      return {
        success: false,
        error: `Некорректная схема: ${firstError.path.join('.')} — ${firstError.message}`,
      }
    }

    return { success: true, schema: parsed.data }
  } catch {
    return { success: false, error: 'Невалидный JSON. Проверьте синтаксис.' }
  }
}
