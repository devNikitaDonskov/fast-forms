import { FormElement } from '../../../entities/form-element'

const LAYOUT_TYPES = new Set<FormElement['type']>(['heading', 'paragraph', 'divider'])

export function collectFormValues(
  form: HTMLFormElement,
  elements: FormElement[],
): Record<string, unknown> {
  const formData = new FormData(form)
  const values: Record<string, unknown> = {}

  for (const element of elements) {
    if (LAYOUT_TYPES.has(element.type)) continue

    if (element.type === 'checkbox') {
      values[element.id] = formData.getAll(element.id)
      continue
    }

    if (element.type === 'file') {
      const file = formData.get(element.id)
      values[element.id] =
        file instanceof File && file.size > 0
          ? { name: file.name, size: file.size, type: file.type }
          : null
      continue
    }

    if (element.type === 'rating') {
      const raw = formData.get(element.id)
      values[element.id] = raw ? Number(raw) : null
      continue
    }

    values[element.id] = formData.get(element.id) ?? ''
  }

  return values
}
