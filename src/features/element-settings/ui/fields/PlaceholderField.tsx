import { UseFormRegister } from 'react-hook-form'
import { ElementSettingsFormValues } from '../../model/schema'
import { settingsInputClass } from './inputStyles'

interface PlaceholderFieldProps {
  register: UseFormRegister<ElementSettingsFormValues>
}

export function PlaceholderField({ register }: PlaceholderFieldProps) {
  return (
    <fieldset>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Подсказка (placeholder)
      </label>
      <input
        {...register('placeholder')}
        className={settingsInputClass}
        placeholder="Введите подсказку..."
      />
    </fieldset>
  )
}
