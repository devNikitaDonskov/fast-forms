import { UseFormRegister } from 'react-hook-form'
import { FormElement } from '../../../../entities/form-element'
import { ElementSettingsFormValues } from '../../model/schema'
import { supportsLengthValidation } from '../../lib/fieldCapabilities'
import { settingsSmallInputClass } from './inputStyles'

interface ValidationFieldProps {
  elementType: FormElement['type']
  register: UseFormRegister<ElementSettingsFormValues>
}

export function ValidationField({ elementType, register }: ValidationFieldProps) {
  return (
    <fieldset className="space-y-3 rounded-md border border-gray-200 p-3">
      <legend className="text-sm font-medium text-gray-700 px-1">Валидация</legend>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          {...register('validation.required')}
          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        />
        <span className="text-sm text-gray-700">Обязательное поле</span>
      </label>

      {supportsLengthValidation(elementType) && (
        <div className="flex gap-3">
          <fieldset className="flex-1">
            <label className="block text-xs text-gray-500 mb-1">Мин. символов</label>
            <input
              type="number"
              {...register('validation.minLength')}
              min={0}
              className={settingsSmallInputClass}
            />
          </fieldset>
          <fieldset className="flex-1">
            <label className="block text-xs text-gray-500 mb-1">Макс. символов</label>
            <input
              type="number"
              {...register('validation.maxLength')}
              min={1}
              className={settingsSmallInputClass}
            />
          </fieldset>
        </div>
      )}

      <fieldset>
        <label className="block text-xs text-gray-500 mb-1">Сообщение при ошибке</label>
        <input
          {...register('validation.customMessage')}
          className={settingsSmallInputClass}
          placeholder="Например: Введите корректный email"
        />
      </fieldset>
    </fieldset>
  )
}
