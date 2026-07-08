import { FormElement } from '../../../entities/form-element'

const PLACEHOLDER_FIELD_TYPES = new Set<FormElement['type']>([
  'text',
  'textarea',
  'number',
  'email',
  'phone',
])

const OPTIONS_FIELD_TYPES = new Set<FormElement['type']>(['select', 'radio', 'checkbox'])

const LAYOUT_FIELD_TYPES = new Set<FormElement['type']>(['heading', 'paragraph', 'divider'])

export function supportsPlaceholder(type: FormElement['type']): boolean {
  return PLACEHOLDER_FIELD_TYPES.has(type)
}

export function supportsOptions(type: FormElement['type']): boolean {
  return OPTIONS_FIELD_TYPES.has(type)
}

export function supportsValidation(type: FormElement['type']): boolean {
  return !LAYOUT_FIELD_TYPES.has(type)
}

export function supportsLengthValidation(type: FormElement['type']): boolean {
  return type === 'text' || type === 'textarea'
}

export function getElementOptions(
  element: FormElement,
): Array<{ id: string; label: string; value: string }> {
  if (element.type === 'select' || element.type === 'radio' || element.type === 'checkbox') {
    return element.options
  }
  return []
}
