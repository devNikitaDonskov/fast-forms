// Публичное API сущности form-element
// Всё, что нужно из этой сущности — импортируй только отсюда

export type {
  FormElement,
  TextElement,
  TextareaElement,
  SelectElement,
  RadioElement,
  CheckboxElement,
  RatingElement,
  HeadingElement,
  ParagraphElement,
  ValidationRules,
  SelectOption,
} from './model/schema';

export {
  FormElementSchema,
  ValidationRulesSchema,
  SelectOptionSchema,
} from './model/schema';

export { createFormElement } from './lib/factory';
