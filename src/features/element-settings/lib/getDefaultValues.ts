import { FormElement } from '../../../entities/form-element'
import { ElementSettingsFormValues } from '../model/schema'
import { getElementOptions, supportsPlaceholder } from './fieldCapabilities'

export function getElementSettingsDefaultValues(element: FormElement): ElementSettingsFormValues {
  return {
    label: element.label,
    placeholder: supportsPlaceholder(element.type) ? (element.placeholder ?? '') : '',
    description: element.description ?? '',
    options: getElementOptions(element),
    validation: element.validation,
  }
}
