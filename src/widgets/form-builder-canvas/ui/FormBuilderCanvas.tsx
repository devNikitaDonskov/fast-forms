'use client'

import React from 'react'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import { PALETTE_PLACEHOLDER_ID, useFormStore } from '../../../entities/form-schema'
import { SortableItem } from '../../../features/drag-and-drop'
import { useFormSubmit } from '../../../features/form-submit'
import { CanvasElement } from './CanvasElement'
import { cn } from '../../../shared/lib/cn'

const CANVAS_DROPPABLE_ID = 'form-canvas'

/**
 * Центральный холст конструктора.
 * Принимает дропы из палитры и сортирует существующие элементы.
 */
export function FormBuilderCanvas() {
  const { schema, selectedElementId, selectElement, mode } = useFormStore()
  const { elements, settings } = schema

  const formElements = elements.filter((el) => el.id !== PALETTE_PLACEHOLDER_ID)

  const { handleSubmit, status, message } = useFormSubmit({
    formId: schema.id,
    formTitle: schema.title,
    elements: formElements,
    successMessage: settings.successMessage,
  })

  const { setNodeRef, isOver } = useDroppable({
    id: CANVAS_DROPPABLE_ID,
  })

  const sortableIds = formElements.map((el) => el.id)

  const renderElements = () => {
    if (mode === 'preview') {
      if (formElements.length === 0) {
        return <EmptyCanvasPlaceholder isOver={isOver} />
      }

      return formElements.map((element) => (
        <div key={element.id} className="group">
          <SortableItem
            id={element.id}
            isSelected={selectedElementId === element.id}
            disabled
          >
            <CanvasElement
              element={element}
              isSelected={false}
              mode={mode}
              onClick={() => {}}
            />
          </SortableItem>
        </div>
      ))
    }

    if (elements.length === 0) {
      return <EmptyCanvasPlaceholder isOver={isOver} />
    }

    return elements.map((element) => {
      if (element.id === PALETTE_PLACEHOLDER_ID) {
        return (
          <div
            key={PALETTE_PLACEHOLDER_ID}
            className="h-16 w-full rounded-lg border-2 border-dashed border-indigo-300 bg-indigo-50/40 animate-pulse transition-all"
          />
        )
      }

      return (
        <div key={element.id} className="group">
          <SortableItem
            id={element.id}
            isSelected={selectedElementId === element.id}
            disabled={false}
          >
            <CanvasElement
              element={element}
              isSelected={selectedElementId === element.id}
              mode={mode}
              onClick={() => selectElement(element.id)}
            />
          </SortableItem>
        </div>
      )
    })
  }

  const canvasContent = (
    <>
      <FormHeader />

      <SortableContext items={sortableIds} strategy={verticalListSortingStrategy}>
        <div className="mt-6 space-y-3">{renderElements()}</div>
      </SortableContext>

      {mode === 'preview' && formElements.length > 0 && (
        <div className="mt-8 space-y-3">
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-base font-semibold text-white hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60"
          >
            {status === 'loading' ? 'Отправка...' : settings.submitButtonLabel}
          </button>

          {message && (
            <p
              className={cn(
                'text-center text-sm',
                status === 'success' ? 'text-green-600' : 'text-red-600',
              )}
            >
              {message}
            </p>
          )}
        </div>
      )}
    </>
  )

  return (
    <main
      ref={setNodeRef}
      className={cn(
        'flex-1 overflow-y-auto min-h-full',
        'transition-colors',
        isOver && 'bg-indigo-50/50',
      )}
      onClick={(e) => {
        if (e.target === e.currentTarget) selectElement(null)
      }}
    >
      <div className="mx-auto max-w-2xl py-10 px-4 mb-40">
        {mode === 'preview' ? (
          <form onSubmit={handleSubmit}>{canvasContent}</form>
        ) : (
          canvasContent
        )}
      </div>
    </main>
  )
}

// ─── Заголовок формы ──────────────────────────────────────────────────────────

function FormHeader() {
  const { schema, updateFormTitle, updateFormDescription, mode } = useFormStore()

  if (mode === 'preview') {
    return (
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-gray-900">{schema.title}</h1>
        {schema.description && <p className="mt-1 text-gray-500">{schema.description}</p>}
      </div>
    )
  }

  return (
    <div className="mb-2 space-y-2">
      <input
        value={schema.title}
        onChange={(e) => updateFormTitle(e.target.value)}
        className="w-full border-0 border-b-2 border-transparent bg-transparent text-2xl font-bold text-gray-900 focus:border-indigo-400 focus:outline-none pb-1 placeholder:text-gray-300"
        placeholder="Название формы"
      />
      <input
        value={schema.description ?? ''}
        onChange={(e) => updateFormDescription(e.target.value)}
        className="w-full border-0 border-b border-transparent bg-transparent text-gray-500 focus:border-gray-300 focus:outline-none placeholder:text-gray-300"
        placeholder="Описание формы (необязательно)"
      />
    </div>
  )
}

// ─── Пустой холст ─────────────────────────────────────────────────────────────

function EmptyCanvasPlaceholder({ isOver }: { isOver: boolean }) {
  return (
    <div
      className={cn(
        'flex min-h-48 flex-col items-center justify-center rounded-xl border-2 border-dashed transition-colors',
        isOver ? 'border-indigo-400 bg-indigo-50 text-indigo-600' : 'border-gray-300 text-gray-400',
      )}
    >
      <svg
        className="mb-3 h-10 w-10 opacity-40"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
      </svg>
      <p className="text-sm font-medium">
        {isOver ? 'Отпустите для добавления' : 'Перетащите элемент из панели слева'}
      </p>
    </div>
  )
}
