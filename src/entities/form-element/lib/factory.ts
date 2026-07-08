import { generateId } from '../../../shared/lib/utils'
import { FieldType } from '../../../shared/types'
import { FormElement, SelectOption } from '../model/schema'

const DEFAULT_OPTIONS: SelectOption[] = [
  { id: generateId(), label: 'Вариант 1', value: 'option_1' },
  { id: generateId(), label: 'Вариант 2', value: 'option_2' },
]

/**
 * Создаёт новый элемент формы с дефолтными значениями по типу.
 * Используется при перетаскивании из палитры на холст.
 */
export function createFormElement(type: FieldType, order: number): FormElement {
  const base = {
    id: generateId(),
    label: getDefaultLabel(type),
    order,
  }

  switch (type) {
    case 'text':
      return { ...base, type: 'text' }
    case 'textarea':
      return { ...base, type: 'textarea', rows: 4 }
    case 'number':
      return { ...base, type: 'number' }
    case 'email':
      return { ...base, type: 'email' }
    case 'phone':
      return { ...base, type: 'phone' }
    case 'select':
      return { ...base, type: 'select', options: [...DEFAULT_OPTIONS], multiple: false }
    case 'radio':
      return { ...base, type: 'radio', options: [...DEFAULT_OPTIONS] }
    case 'checkbox':
      return { ...base, type: 'checkbox', options: [...DEFAULT_OPTIONS], defaultValue: [] }
    case 'date':
      return { ...base, type: 'date' }
    case 'file':
      return { ...base, type: 'file', multiple: false }
    case 'rating':
      return { ...base, type: 'rating', maxRating: 5 }
    case 'heading':
      return { ...base, type: 'heading', level: 2 }
    case 'paragraph':
      return { ...base, type: 'paragraph', content: 'Введите текст описания...' }
    case 'divider':
      return { ...base, type: 'divider' }
  }
}

function getDefaultLabel(type: FieldType): string {
  const labels: Record<FieldType, string> = {
    text: 'Текстовое поле',
    textarea: 'Многострочный текст',
    number: 'Числовое поле',
    email: 'Email',
    phone: 'Телефон',
    select: 'Выберите вариант',
    radio: 'Выберите один вариант',
    checkbox: 'Выберите варианты',
    date: 'Выберите дату',
    file: 'Загрузите файл',
    rating: 'Оцените',
    heading: 'Заголовок раздела',
    paragraph: 'Описание',
    divider: '',
  }
  return labels[type]
}
