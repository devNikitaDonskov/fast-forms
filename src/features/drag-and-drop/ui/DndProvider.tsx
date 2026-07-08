// 'use client'

// import React, { useCallback } from 'react'
// import {
//   DndContext,
//   DragEndEvent,
//   DragOverEvent,
//   DragStartEvent,
//   PointerSensor,
//   KeyboardSensor,
//   closestCenter,
//   useSensor,
//   useSensors,
//   defaultAnnouncements,
//   defaultScreenReaderInstructions,
// } from '@dnd-kit/core'
// import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
// import { useFormStore } from '../../../entities/form-schema'
// import { createFormElement } from '../../../entities/form-element'
// import { FieldType } from '../../../shared/types'
// import { useDragState } from '../model/useDragState'

// interface DndProviderProps {
//   children: React.ReactNode
// }

// export function DndProvider({ children }: DndProviderProps) {
//   const { addElement, reorderElements, schema } = useFormStore()
//   const { setActiveId, setDragSource, clearDrag } = useDragState()

//   const sensors = useSensors(
//     useSensor(PointerSensor, {
//       activationConstraint: {
//         distance: 8,
//       },
//     }),
//     useSensor(KeyboardSensor, {
//       coordinateGetter: sortableKeyboardCoordinates,
//     }),
//   )

//   const handleDragStart = useCallback(
//     (event: DragStartEvent) => {
//       const { active } = event

//       setActiveId(String(active.id))

//       const source = active.data.current?.source as 'palette' | 'canvas' | undefined

//       setDragSource(source ?? 'canvas')
//     },
//     [setActiveId, setDragSource],
//   )

//   const handleDragOver = useCallback((_event: DragOverEvent) => {
//     console.log({ event: _event })
//   }, [])

//   const handleDragEnd = useCallback(
//     (event: DragEndEvent) => {
//       const { active, over } = event
//       clearDrag()

//       if (!over) return

//       const source = active.data.current?.source as 'palette' | 'canvas'

//       if (source === 'palette') {
//         const fieldType = active.data.current?.fieldType as FieldType

//         if (!fieldType) return

//         const newElement = createFormElement(fieldType, schema.elements.length)
//         addElement(newElement)

//         return
//       }

//       if (active.id !== over.id) {
//         const elements = schema.elements
//         const fromIndex = elements.findIndex((el) => el.id === active.id)
//         const toIndex = elements.findIndex((el) => el.id === over.id)

//         if (fromIndex !== -1 && toIndex !== -1) reorderElements(fromIndex, toIndex)
//       }
//     },
//     [clearDrag, addElement, reorderElements, schema.elements],
//   )

//   return (
//     <DndContext
//       sensors={sensors}
//       collisionDetection={closestCenter}
//       onDragStart={handleDragStart}
//       onDragOver={handleDragOver}
//       onDragEnd={handleDragEnd}
//       accessibility={{
//         announcements: defaultAnnouncements,
//         screenReaderInstructions: defaultScreenReaderInstructions,
//         container: typeof document !== 'undefined' ? document.body : undefined,
//       }}
//     >
//       {children}
//     </DndContext>
//   )
// }

'use client'

import React, { useCallback, useRef } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  KeyboardSensor,
  rectIntersection,
  // closestCorners, //closestCorners работает стабильнее для вертикальных списков конструкторов
  useSensor,
  useSensors,
  defaultAnnouncements,
  defaultScreenReaderInstructions,
  getFirstCollision,
  CollisionDetection,
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { useFormStore, PALETTE_PLACEHOLDER_ID } from '../../../entities/form-schema'
import { createFormElement } from '../../../entities/form-element'
import { FieldType } from '../../../shared/types'
import { useDragState } from '../model/useDragState'

interface DndProviderProps {
  children: React.ReactNode
}

export function DndProvider({ children }: DndProviderProps) {
  const { addElement, reorderElements, schema, setPalettePlaceholder, clearPalettePlaceholder } =
    useFormStore()
  const { setActiveId, setDragSource, clearDrag } = useDragState()

  // Использование useRef гарантирует, что кэш индекса переживает рендеры
  // и при этом НЕ вызывает повторных циклов обновлений React
  const lastTargetIndexRef = useRef<number | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const { active } = event
      setActiveId(String(active.id))
      const source = active.data.current?.source as 'palette' | 'canvas' | undefined
      setDragSource(source ?? 'canvas')
    },
    [setActiveId, setDragSource],
  )

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event

      // Если унесли мышку за пределы холста
      if (!over) {
        if (lastTargetIndexRef.current !== null) {
          lastTargetIndexRef.current = null
          clearPalettePlaceholder()
        }
        return
      }

      const source = active.data.current?.source as 'palette' | 'canvas'

      // Логика раздвижения работает исключительно для элементов из ПАЛИТРЫ
      if (source === 'palette') {
        const fieldType = active.data.current?.fieldType as FieldType
        if (!fieldType) return

        const overId = over.id
        let targetIndex = schema.elements.length

        if (overId !== 'form-canvas') {
          // Исключаем сам плейсхолдер из поиска индекса, чтобы он не прыгал сам через себя при расчете
          const overIndex = schema.elements
            .filter((el) => el.id !== PALETTE_PLACEHOLDER_ID)
            .findIndex((el) => el.id === overId)

          if (overIndex !== -1) {
            targetIndex = overIndex
          }
        }

        // КРИТИЧЕСКИЙ ФИКС: Стучим в Zustand только если индекс РЕАЛЬНО поменялся.
        // Это полностью предотвращает зацикливание рендеров (Infinite Render Loop)
        if (targetIndex !== lastTargetIndexRef.current) {
          lastTargetIndexRef.current = targetIndex
          setPalettePlaceholder(fieldType, targetIndex)
        }
      }
    },
    [schema.elements, setPalettePlaceholder, clearPalettePlaceholder],
  )

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event

      // Сбрасываем кэш индекса и удаляем плейсхолдер перед финальным расчетом
      const finalTargetIndex = lastTargetIndexRef.current
      lastTargetIndexRef.current = null
      clearPalettePlaceholder()
      clearDrag()

      const source = active.data.current?.source as 'palette' | 'canvas'

      // ─── СЦЕНАРИЙ А: Дроп нового элемента из ПАЛИТРЫ ────────────────────────
      if (source === 'palette') {
        if (!over) return // Бросили за пределами холста

        const fieldType = active.data.current?.fieldType as FieldType
        if (!fieldType) return

        // Берем индекс, на котором остановился плейсхолдер, либо кидаем в конец
        const targetIndex = finalTargetIndex !== null ? finalTargetIndex : schema.elements.length

        // Создаем реальный элемент и передаем индекс в обновленный addElement
        const newElement = createFormElement(fieldType, targetIndex)
        addElement(newElement, targetIndex)
        return
      }

      // ─── СЦЕНАРИЙ Б: СОРТИРОВКА существующих элементов на холсте ────────────
      if (!over) return
      if (active.id !== over.id) {
        const fromIndex = schema.elements.findIndex((el) => el.id === active.id)
        const toIndex = schema.elements.findIndex((el) => el.id === over.id)

        if (fromIndex !== -1 && toIndex !== -1) {
          reorderElements(fromIndex, toIndex)
        }
      }
    },
    [clearDrag, clearPalettePlaceholder, addElement, reorderElements, schema.elements],
  )

  // Кастомный алгоритм: сначала ищет элементы списка, затем холст
  const customCollisionDetection: CollisionDetection = (args) => {
    // 1. Сначала проверяем стандартное пересечение со всеми объектами
    const rectCollisions = rectIntersection(args)

    // 2. Ищем среди пересечений именно элементы формы (SortableItem)
    // Они имеют source: 'canvas' в поле data, которое вы указали в useSortable
    const itemCollision = rectCollisions.find(
      (collision) => collision.data?.droppableContainer?.data?.current?.source === 'canvas',
    )

    // 3. Если курсор находится над каким-то элементом внутри списка,
    // возвращаем именно это пересечение, игнорируя холст целиком
    if (itemCollision) {
      return [itemCollision]
    }

    // 4. Если элементов под курсором нет (мы в самом низу или холст пустой),
    // берем первое попавшееся пересечение (это будет наш 'form-canvas')
    return getFirstCollision(rectCollisions) ? [getFirstCollision(rectCollisions)!] : []
  }

  return (
    <DndContext
      sensors={sensors}
      // collisionDetection={rectIntersection} // Переключено на closestCorners для идеального трекинга стыков карточек
      collisionDetection={customCollisionDetection}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      accessibility={{
        announcements: defaultAnnouncements,
        screenReaderInstructions: defaultScreenReaderInstructions,
        container: typeof document !== 'undefined' ? document.body : undefined,
      }}
    >
      {children}
    </DndContext>
  )
}
