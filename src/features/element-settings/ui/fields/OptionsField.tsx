import { FieldArrayWithId, FieldErrors, UseFormRegister } from 'react-hook-form'
import { ElementSettingsFormValues } from '../../model/schema'
import { settingsSmallInputClass } from './inputStyles'

interface OptionsFieldProps {
  fields: FieldArrayWithId<ElementSettingsFormValues, 'options', 'id'>[]
  register: UseFormRegister<ElementSettingsFormValues>
  errors: FieldErrors<ElementSettingsFormValues>
  onAdd: () => void
  onRemove: (index: number) => void
}

export function OptionsField({ fields, register, errors, onAdd, onRemove }: OptionsFieldProps) {
  return (
    <fieldset className="space-y-3 rounded-md border border-gray-200 p-3">
      <legend className="text-sm font-medium text-gray-700 px-1">Варианты ответов</legend>

      <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
        {fields.map((field, index) => (
          <div key={field.id} className="space-y-1">
            <div className="flex items-center gap-2">
              <input type="hidden" {...register(`options.${index}.id` as const)} />

              <input
                {...register(`options.${index}.label` as const)}
                className={`flex-1 ${settingsSmallInputClass}`}
                placeholder="Текст варианта"
              />

              <input
                {...register(`options.${index}.value` as const)}
                className={`w-1/3 text-gray-500 bg-gray-50 ${settingsSmallInputClass}`}
                placeholder="Значение"
              />

              <button
                type="button"
                onClick={() => onRemove(index)}
                disabled={fields.length <= 1}
                className="text-gray-400 hover:text-red-500 disabled:opacity-30 disabled:hover:text-gray-400 transition-colors p-1"
                title="Удалить вариант"
              >
                ✕
              </button>
            </div>

            {errors.options?.[index]?.label && (
              <p className="text-xs text-red-600">{errors.options[index]?.label?.message}</p>
            )}
            {errors.options?.[index]?.value && (
              <p className="text-xs text-red-600">{errors.options[index]?.value?.message}</p>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="w-full text-left text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors pt-1"
      >
        + Добавить вариант
      </button>
    </fieldset>
  )
}
