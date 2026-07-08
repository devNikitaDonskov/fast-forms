'use client'

import React from 'react'
import { useDraggable, DragOverlay, useDndContext } from '@dnd-kit/core'
import * as LucideIcons from 'lucide-react'
import { FIELD_TYPE_META, FieldTypeMeta } from '../../../shared/config/fieldTypes'
import { FieldType } from '../../../shared/types'
import { cn } from '../../../shared/lib/cn'

// ─── Одна карточка в палитре ──────────────────────────────────────────────────

interface PaletteItemProps {
  fieldType: FieldType
  meta: FieldTypeMeta
}

// ─── Только внешний вид карточки (используется и в списке, и в оверлее) ────────

interface StaticPaletteItemProps {
  meta: FieldTypeMeta
  isDragging?: boolean
  isOverlay?: boolean
}

function StaticPaletteItem({ meta, isDragging, isOverlay }: StaticPaletteItemProps) {
  const IconComponent = (
    LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>
  )[meta.icon]

  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-3 py-2.5',
        'select-none transition-all',
        !isOverlay && 'hover:border-indigo-300 hover:bg-indigo-50 hover:shadow-sm',
        isDragging && 'opacity-30', // Исходный элемент на месте просто блекнет
        isOverlay && 'shadow-xl border-indigo-400 bg-white scale-105 cursor-grabbing', // Стили для летящего клона
      )}
    >
      {IconComponent && <IconComponent className="h-4 w-4 shrink-0 text-indigo-600" />}
      <div className="min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{meta.label}</p>
        <p className="text-xs text-gray-400 truncate">{meta.description}</p>
      </div>
    </div>
  )
}

function PaletteItem({ fieldType, meta }: PaletteItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${fieldType}`,
    data: {
      source: 'palette',
      fieldType,
    },
  })

  // Динамически достаём иконку из lucide-react
  const IconComponent = (
    LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>
  )[meta.icon]

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      role="button"
      tabIndex={0}
      aria-label={`Добавить поле "${meta.label}"`}
      className={cn(
        'flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-3 py-2.5',
        'cursor-grab select-none transition-all',
        'hover:border-indigo-300 hover:bg-indigo-50 hover:shadow-sm',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
        isDragging && 'opacity-50 scale-95',
      )}
    >
      {IconComponent && <IconComponent className="h-4 w-4 shrink-0 text-indigo-600" />}
      <div className="min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{meta.label}</p>
        <p className="text-xs text-gray-400 truncate">{meta.description}</p>
      </div>
    </div>
  )
}

// ─── Группа элементов ─────────────────────────────────────────────────────────

const GROUP_LABELS: Record<FieldTypeMeta['group'], string> = {
  input: 'Поля ввода',
  choice: 'Выбор',
  media: 'Медиа',
  layout: 'Разметка',
}

function PaletteDragOverlay() {
  const { active } = useDndContext()

  // Если ничего не тащим или тащим НЕ из палитры — ничего не рисуем
  if (!active || active.data.current?.source !== 'palette') {
    return null
  }

  const fieldType = active.data.current.fieldType as FieldType
  const meta = FIELD_TYPE_META[fieldType]

  if (!meta) return null

  return <StaticPaletteItem meta={meta} isOverlay />
}

// ─── Вся палитра ──────────────────────────────────────────────────────────────

export function ElementsPalette() {
  const grouped = Object.entries(FIELD_TYPE_META).reduce<
    Record<FieldTypeMeta['group'], Array<[FieldType, FieldTypeMeta]>>
  >(
    (acc, [type, meta]) => {
      acc[meta.group].push([type as FieldType, meta])
      return acc
    },
    { input: [], choice: [], media: [], layout: [] },
  )

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-gray-50">
      <div className="border-b border-gray-200 p-4">
        <h2 className="text-sm font-semibold text-gray-700">Элементы</h2>
        <p className="mt-0.5 text-xs text-gray-400">Перетащите на холст</p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-5">
        {(
          Object.entries(grouped) as Array<
            [FieldTypeMeta['group'], Array<[FieldType, FieldTypeMeta]>]
          >
        ).map(
          ([group, items]) =>
            items.length > 0 && (
              <section key={group}>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {GROUP_LABELS[group]}
                </h3>
                <div className="space-y-1.5">
                  {items.map(([type, meta]) => (
                    <PaletteItem key={type} fieldType={type} meta={meta} />
                  ))}
                </div>
              </section>
            ),
        )}
      </div>

      {/* Оверлей рендерится внутри компонента палитры, но за за счёт dnd-kit */}
      {/* он автоматически создаст портал и вынесет элемент в корень body */}
      <DragOverlay dropAnimation={null}>
        <PaletteDragOverlay />
      </DragOverlay>
    </aside>
  )
}
