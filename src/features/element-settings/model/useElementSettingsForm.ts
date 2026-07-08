import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormElement } from '../../../entities/form-element'
import { useFormStore } from '../../../entities/form-schema'
import { generateId } from '../../../shared/lib/utils'
import { buildElementPatch } from '../lib/buildElementPatch'
import { getElementSettingsDefaultValues } from '../lib/getDefaultValues'
import { ElementSettingsFormSchema, ElementSettingsFormValues } from './schema'

export function useElementSettingsForm(element: FormElement) {
  const { updateElement } = useFormStore()

  const form = useForm<ElementSettingsFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(ElementSettingsFormSchema) as any,
    defaultValues: getElementSettingsDefaultValues(element),
  })

  const optionsFieldArray = useFieldArray({
    control: form.control,
    name: 'options',
  })

  const saveForm = () => {
    form.handleSubmit((values) => {
      updateElement(element.id, buildElementPatch(element, values))
    })()
  }

  const handleBlur = (event: React.FocusEvent<HTMLFormElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node)) {
      return
    }
    saveForm()
  }

  const handleAddOption = () => {
    const nextIndex = optionsFieldArray.fields.length + 1
    optionsFieldArray.append({
      id: generateId(),
      label: `Вариант ${nextIndex}`,
      value: `option_${nextIndex}`,
    })
    setTimeout(saveForm, 0)
  }

  const handleRemoveOption = (index: number) => {
    optionsFieldArray.remove(index)
    setTimeout(saveForm, 0)
  }

  return {
    form,
    optionsFieldArray,
    handleBlur,
    handleAddOption,
    handleRemoveOption,
  }
}
