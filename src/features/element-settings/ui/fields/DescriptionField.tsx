import { UseFormRegister } from 'react-hook-form'
import { ElementSettingsFormValues } from '../../model/schema'
import { settingsInputClass } from './inputStyles'

interface DescriptionFieldProps {
  register: UseFormRegister<ElementSettingsFormValues>
}

export function DescriptionField({ register }: DescriptionFieldProps) {
  return (
    <fieldset>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Описание (подпись под полем)
      </label>
      <input
        {...register('description')}
        className={settingsInputClass}
        placeholder="Необязательное пояснение"
      />
    </fieldset>
  )
}
