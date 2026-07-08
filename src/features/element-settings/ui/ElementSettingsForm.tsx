'use client'

import { FormElement } from '../../../entities/form-element'
import { supportsOptions, supportsPlaceholder, supportsValidation } from '../lib/fieldCapabilities'
import { useElementSettingsForm } from '../model/useElementSettingsForm'
import { DescriptionField } from './fields/DescriptionField'
import { LabelField } from './fields/LabelField'
import { OptionsField } from './fields/OptionsField'
import { PlaceholderField } from './fields/PlaceholderField'
import { ValidationField } from './fields/ValidationField'

interface ElementSettingsFormProps {
  element: FormElement
}

/**
 * Форма редактирования настроек выбранного элемента.
 * Сохраняет в store при потере фокуса с формы.
 */
export function ElementSettingsForm({ element }: ElementSettingsFormProps) {
  const { form, optionsFieldArray, handleBlur, handleAddOption, handleRemoveOption } =
    useElementSettingsForm(element)

  const { register, formState } = form

  return (
    <form onBlur={handleBlur} className="space-y-4 p-4">
      <LabelField register={register} error={formState.errors.label} />

      {supportsPlaceholder(element.type) && <PlaceholderField register={register} />}

      <DescriptionField register={register} />

      {supportsOptions(element.type) && (
        <OptionsField
          fields={optionsFieldArray.fields}
          register={register}
          errors={formState.errors}
          onAdd={handleAddOption}
          onRemove={handleRemoveOption}
        />
      )}

      {supportsValidation(element.type) && (
        <ValidationField elementType={element.type} register={register} />
      )}
    </form>
  )
}
