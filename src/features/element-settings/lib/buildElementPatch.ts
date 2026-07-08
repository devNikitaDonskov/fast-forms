import { FormElement } from '../../../entities/form-element'
import { ElementSettingsFormValues } from '../model/schema'
import { supportsPlaceholder } from './fieldCapabilities'

export function buildElementPatch(
  element: FormElement,
  values: ElementSettingsFormValues,
): Partial<FormElement> {
  const basePatch = {
    label: values.label,
    description: values.description || undefined,
    validation: values.validation,
  }

  if (element.type === 'select' || element.type === 'radio' || element.type === 'checkbox') {
    return {
      ...basePatch,
      options: values.options ?? element.options,
    } as Partial<FormElement>
  }

  const patch: Partial<FormElement> = { ...basePatch }

  if (supportsPlaceholder(element.type)) {
    patch.placeholder = values.placeholder || undefined
  }

  return patch
}
