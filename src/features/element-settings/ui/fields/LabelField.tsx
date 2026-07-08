import { FieldErrors, UseFormRegister } from 'react-hook-form'
import { ElementSettingsFormValues } from '../../model/schema'
import { settingsInputClass } from './inputStyles'

interface LabelFieldProps {
  register: UseFormRegister<ElementSettingsFormValues>
  error?: FieldErrors<ElementSettingsFormValues>['label']
}

export function LabelField({ register, error }: LabelFieldProps) {
  return (
    <fieldset>
      <label className="block text-sm font-medium text-gray-700 mb-1">Название</label>
      <input
        {...register('label')}
        className={settingsInputClass}
        placeholder="Введите название поля"
      />
      {error && <p className="mt-1 text-xs text-red-600">{error.message}</p>}
    </fieldset>
  )
}
