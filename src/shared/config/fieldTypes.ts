import { FieldType } from '../types';

export interface FieldTypeMeta {
  label: string;
  icon: string; // имя иконки из lucide-react
  description: string;
  group: 'input' | 'choice' | 'media' | 'layout';
}

export const FIELD_TYPE_META: Record<FieldType, FieldTypeMeta> = {
  text: {
    label: 'Текстовое поле',
    icon: 'Type',
    description: 'Однострочный ввод текста',
    group: 'input',
  },
  textarea: {
    label: 'Многострочный текст',
    icon: 'AlignLeft',
    description: 'Текстовая область для длинных ответов',
    group: 'input',
  },
  number: {
    label: 'Число',
    icon: 'Hash',
    description: 'Числовой ввод',
    group: 'input',
  },
  email: {
    label: 'Email',
    icon: 'Mail',
    description: 'Поле для email-адреса',
    group: 'input',
  },
  phone: {
    label: 'Телефон',
    icon: 'Phone',
    description: 'Поле для номера телефона',
    group: 'input',
  },
  select: {
    label: 'Выпадающий список',
    icon: 'ChevronDown',
    description: 'Выбор одного значения из списка',
    group: 'choice',
  },
  radio: {
    label: 'Радиокнопки',
    icon: 'CircleDot',
    description: 'Выбор одного из вариантов',
    group: 'choice',
  },
  checkbox: {
    label: 'Чекбоксы',
    icon: 'CheckSquare',
    description: 'Выбор нескольких вариантов',
    group: 'choice',
  },
  date: {
    label: 'Дата',
    icon: 'Calendar',
    description: 'Выбор даты',
    group: 'input',
  },
  file: {
    label: 'Загрузка файла',
    icon: 'Upload',
    description: 'Поле для загрузки файлов',
    group: 'media',
  },
  rating: {
    label: 'Рейтинг',
    icon: 'Star',
    description: 'Оценка от 1 до N',
    group: 'choice',
  },
  heading: {
    label: 'Заголовок',
    icon: 'Heading',
    description: 'Текстовый заголовок раздела',
    group: 'layout',
  },
  paragraph: {
    label: 'Текст',
    icon: 'FileText',
    description: 'Блок описательного текста',
    group: 'layout',
  },
  divider: {
    label: 'Разделитель',
    icon: 'Minus',
    description: 'Горизонтальная линия-разделитель',
    group: 'layout',
  },
};
