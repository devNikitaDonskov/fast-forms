import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { FormSchema, FormSettings, PALETTE_PLACEHOLDER_ID, createEmptyFormSchema } from './schema'
import { FormElement } from '../../form-element/model/schema'
import { AppMode, FieldType } from '../../../shared/types'
import { arrayMove, generateId } from '../../../shared/lib/utils'

// ─── Типы стора ───────────────────────────────────────────────────────────────

interface FormStoreState {
  schema: FormSchema
  selectedElementId: string | null
  mode: AppMode
  isDirty: boolean
}

interface FormStoreActions {
  // Режим
  setMode: (mode: AppMode) => void

  // Элементы
  addElement: (element: FormElement, targetIndex?: number) => void
  updateElement: (id: string, patch: Partial<FormElement>) => void
  removeElement: (id: string) => void
  reorderElements: (fromIndex: number, toIndex: number) => void
  duplicateElement: (id: string) => void

  // Выделение
  selectElement: (id: string | null) => void

  // Форма целиком
  updateFormTitle: (title: string) => void
  updateFormDescription: (description: string) => void
  updateFormSettings: (settings: Partial<FormSettings>) => void

  // Импорт / экспорт
  loadSchema: (schema: FormSchema) => void
  resetSchema: () => void

  // Утилиты
  getSelectedElement: () => FormElement | null

  setPalettePlaceholder: (fieldType: FieldType, targetIndex: number) => void
  clearPalettePlaceholder: () => void
}

type FormStore = FormStoreState & FormStoreActions

// ─── Стор ─────────────────────────────────────────────────────────────────────

export const useFormStore = create<FormStore>()(
  devtools(
    persist(
      immer((set, get) => ({
        // Начальное состояние
        schema: createEmptyFormSchema(),
        selectedElementId: null,
        mode: 'admin',
        isDirty: false,

        // ── Режим ──────────────────────────────────────────────────────────
        setMode: (mode) =>
          set((state) => {
            state.mode = mode
            state.selectedElementId = null
          }),

        // ── Элементы ───────────────────────────────────────────────────────
        addElement: (element, targetIndex) =>
          set((state) => {
            // Если индекс передан, вставляем элемент точно на его место
            if (typeof targetIndex === 'number' && targetIndex >= 0) {
              state.schema.elements.splice(targetIndex, 0, element)
            } else {
              // Иначе (поведение по умолчанию) — пушим в конец
              state.schema.elements.push(element)
            }

            // Так как индексы массива сместились, обновляем поле order
            state.schema.elements.forEach((el, i) => {
              el.order = i
            })

            state.schema.updatedAt = new Date().toISOString()
            state.isDirty = true
          }),

        updateElement: (id, patch) =>
          set((state) => {
            const idx = state.schema.elements.findIndex((el) => el.id === id)
            if (idx !== -1) {
              Object.assign(state.schema.elements[idx], patch)
              state.schema.updatedAt = new Date().toISOString()
              state.isDirty = true
            }
          }),

        removeElement: (id) =>
          set((state) => {
            state.schema.elements = state.schema.elements.filter((el) => el.id !== id)
            if (state.selectedElementId === id) state.selectedElementId = null
            state.schema.updatedAt = new Date().toISOString()
            state.isDirty = true
          }),

        reorderElements: (fromIndex, toIndex) =>
          set((state) => {
            state.schema.elements = arrayMove(state.schema.elements, fromIndex, toIndex)
            // Пересчитываем order
            state.schema.elements.forEach((el, i) => {
              el.order = i
            })
            state.schema.updatedAt = new Date().toISOString()
            state.isDirty = true
          }),

        duplicateElement: (id) =>
          set((state) => {
            const original = state.schema.elements.find((el) => el.id === id)
            if (!original) return
            const clone = {
              ...JSON.parse(JSON.stringify(original)),
              id: generateId(),
              order: original.order + 1,
            }
            const idx = state.schema.elements.findIndex((el) => el.id === id)
            state.schema.elements.splice(idx + 1, 0, clone)
            // Пересчитываем order
            state.schema.elements.forEach((el, i) => {
              el.order = i
            })
            state.isDirty = true
          }),

        // ── Выделение ──────────────────────────────────────────────────────
        selectElement: (id) =>
          set((state) => {
            state.selectedElementId = id
          }),

        // ── Форма целиком ──────────────────────────────────────────────────
        updateFormTitle: (title) =>
          set((state) => {
            state.schema.title = title
            state.schema.updatedAt = new Date().toISOString()
            state.isDirty = true
          }),

        updateFormDescription: (description) =>
          set((state) => {
            state.schema.description = description
            state.schema.updatedAt = new Date().toISOString()
            state.isDirty = true
          }),

        updateFormSettings: (settings) =>
          set((state) => {
            Object.assign(state.schema.settings, settings)
            state.schema.updatedAt = new Date().toISOString()
            state.isDirty = true
          }),

        // ── Импорт / экспорт ───────────────────────────────────────────────
        loadSchema: (schema) =>
          set((state) => {
            state.schema = schema
            state.selectedElementId = null
            state.isDirty = false
          }),

        resetSchema: () =>
          set((state) => {
            state.schema = createEmptyFormSchema()
            state.selectedElementId = null
            state.isDirty = false
          }),

        // ── Утилиты ────────────────────────────────────────────────────────
        getSelectedElement: () => {
          const { schema, selectedElementId } = get()
          return schema.elements.find((el) => el.id === selectedElementId) ?? null
        },

        // Внутри создания стора (в immer):
        setPalettePlaceholder: (fieldType, targetIndex) =>
          set((state) => {
            // Удаляем старый плейсхолдер, если он уже был где-то в массиве
            state.schema.elements = state.schema.elements.filter(
              (el) => el.id !== PALETTE_PLACEHOLDER_ID,
            )

            // Создаем временный объект-заглушку
            const placeholderElement: FormElement = {
              id: PALETTE_PLACEHOLDER_ID,
              type: 'text', // Тип для Zod валидации
              label: 'Добавление элемента...',
              order: targetIndex,
            }

            // Вставляем плейсхолдер в массив по нужному индексу
            state.schema.elements.splice(targetIndex, 0, placeholderElement)

            // Обновляем order для корректной анимации sortable
            state.schema.elements.forEach((el, i) => {
              el.order = i
            })
          }),

        clearPalettePlaceholder: () =>
          set((state) => {
            // Просто вычищаем плейсхолдер из массива
            state.schema.elements = state.schema.elements.filter(
              (el) => el.id !== PALETTE_PLACEHOLDER_ID,
            )
            state.schema.elements.forEach((el, i) => {
              el.order = i
            })
          }),
      })),
      {
        name: 'form-builder-storage',
        // Сохраняем только схему, не UI-состояние
        partialize: (state) => ({ schema: state.schema }),
      },
    ),
    { name: 'FormStore' },
  ),
)
